import fs from 'node:fs';
import path from 'node:path';

const taxonomy = {
  'icebreakers': ['quick-picks', 'first-impressions', 'daily-habits', 'would-you-rather'],
  'romantic': ['sweet-moments', 'memories', 'future-together', 'love-language'],
  'sexy-questions': ['light', 'flirty', 'spicy', 'savage'],
  'deep-talk': ['values', 'fears', 'dreams', 'identity'],
  'relationship': ['communication', 'trust', 'boundaries', 'conflict'],
  'fun-challenges': ['dares', 'missions', 'roleplay', 'chaos'],
  'preferences': ['dates', 'food', 'lifestyle', 'gifts'],
  'scenarios': ['dream-date', 'weekend-plan', 'vacation-mode', 'home-vs-out'],
  'hot-takes': ['opinions', 'debates', 'controversial', 'red-flags'],
  'fantasy': ['secret-wishes', 'alternate-universe', 'power-dynamics', 'what-if'],
};

function normalize(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[¿?¡!.,]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const batchPath = path.resolve('uploads/questions_batch_002_60.json');
const batch = JSON.parse(fs.readFileSync(batchPath, 'utf8'));

const existingSets = [
  path.resolve('uploads/questions_20_por_categoria.json'),
  path.resolve('supabase-questions.json'),
];

const existingTexts = new Set();
for (const p of existingSets) {
  if (!fs.existsSync(p)) continue;
  const data = JSON.parse(fs.readFileSync(p, 'utf8'));
  for (const row of data) {
    if (row.text) existingTexts.add(normalize(row.text));
  }
}

const errors = [];
const seenIds = new Set();
const seenTexts = new Set();
const categoriesUsed = new Set();

if (batch.length !== 60) {
  errors.push(`Se esperaban 60 filas, hay ${batch.length}.`);
}

for (const [i, row] of batch.entries()) {
  const tag = `Fila ${i + 1} (${row.question_id})`;

  if (!row.question_id || seenIds.has(row.question_id)) {
    errors.push(`${tag}: question_id vacio o repetido dentro del lote.`);
  }
  seenIds.add(row.question_id);

  if (!['multiple_choice', 'hybrid', 'free_text'].includes(row.type)) {
    errors.push(`${tag}: type invalido (${row.type}).`);
  }

  const validSubs = taxonomy[row.category];
  if (!validSubs) {
    errors.push(`${tag}: category invalida (${row.category}).`);
  } else if (!validSubs.includes(row.subcategory)) {
    errors.push(`${tag}: subcategory invalida para ${row.category} (${row.subcategory}).`);
  }
  categoriesUsed.add(row.category);

  if (!Number.isInteger(row.intensity) || row.intensity < 1 || row.intensity > 5) {
    errors.push(`${tag}: intensity fuera de rango (${row.intensity}).`);
  }

  if (!row.text || row.text.length > 500) {
    errors.push(`${tag}: text vacio o mayor a 500 caracteres.`);
  }

  if (row.type === 'free_text') {
    const hasOptions = [row.option_1, row.option_2, row.option_3, row.option_4].some((o) => o && o.trim());
    if (hasOptions) errors.push(`${tag}: free_text no debe traer opciones.`);
  } else {
    const options = [row.option_1, row.option_2, row.option_3, row.option_4].filter((o) => o && o.trim());
    if (options.length < 2) errors.push(`${tag}: se requieren al menos 2 opciones no vacias.`);
  }

  const norm = normalize(row.text || '');
  if (existingTexts.has(norm)) {
    errors.push(`${tag}: duplicado (texto ya existe en el corpus previo).`);
  }
  if (seenTexts.has(norm)) {
    errors.push(`${tag}: duplicado dentro del propio lote nuevo.`);
  }
  seenTexts.add(norm);
}

for (const cat of Object.keys(taxonomy)) {
  if (!categoriesUsed.has(cat)) {
    errors.push(`Falta cobertura de la categoria ${cat}.`);
  }
}

const result = {
  total_candidatas: batch.length,
  categorias: Array.from(categoriesUsed).sort(),
  categorias_totales_taxonomia: Object.keys(taxonomy).length,
  errores: errors,
  valido: errors.length === 0,
  timestamp: new Date().toISOString(),
};

fs.writeFileSync(path.resolve('uploads/questions_batch_002_60.validation.json'), `${JSON.stringify(result, null, 2)}\n`, 'utf8');

console.log(JSON.stringify(result, null, 2));

if (!result.valido) {
  process.exit(1);
}
