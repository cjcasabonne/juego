import fs from 'node:fs';
import path from 'node:path';

const existingPath = path.resolve('preguntas_existentes.json');
const existing = JSON.parse(fs.readFileSync(existingPath, 'utf8'));

const taxonomy = {
  icebreakers: ['quick-picks', 'first-impressions', 'daily-habits', 'would-you-rather'],
  romantic: ['sweet-moments', 'memories', 'future-together', 'love-language'],
  'sexy-questions': ['light', 'flirty', 'spicy', 'savage'],
  'deep-talk': ['values', 'fears', 'dreams', 'identity'],
  relationship: ['communication', 'trust', 'boundaries', 'conflict'],
  'fun-challenges': ['dares', 'missions', 'roleplay', 'chaos'],
  preferences: ['dates', 'food', 'lifestyle', 'gifts'],
  scenarios: ['dream-date', 'weekend-plan', 'vacation-mode', 'home-vs-out'],
  'hot-takes': ['opinions', 'debates', 'controversial', 'red-flags'],
  fantasy: ['secret-wishes', 'alternate-universe', 'power-dynamics', 'what-if'],
};

function opt(...texts) {
  return texts.map((t, i) => ({ id: `opt_${i + 1}`, text: t }));
}

const rows = [
  // icebreakers
  { category: 'icebreakers', subcategory: 'quick-picks', type: 'multiple_choice', intensity: 1, text: '¿Qué tema eliges casi siempre para arrancar una conversación nueva?', options: opt('el clima o el lugar', 'algo gracioso que vi', 'una pregunta directa', 'un cumplido sincero') },
  { category: 'icebreakers', subcategory: 'quick-picks', type: 'free_text', intensity: 1, text: '¿Qué pregunta te gustaría que te hicieran más seguido al conocer gente?' },
  { category: 'icebreakers', subcategory: 'first-impressions', type: 'hybrid', intensity: 2, text: '¿Qué tono de voz te genera más confianza al conocer a alguien?', options: opt('calmado', 'entusiasta', 'directo', 'depende del momento') },
  { category: 'icebreakers', subcategory: 'first-impressions', type: 'multiple_choice', intensity: 1, text: '¿Qué actitud inicial te hace bajar la guardia más rápido?', options: opt('la honestidad', 'el sentido del humor', 'la calma', 'el interés genuino') },
  { category: 'icebreakers', subcategory: 'daily-habits', type: 'free_text', intensity: 2, text: '¿Qué pequeño ritual tuyo cambiarías si empezaras a vivir con alguien?' },
  { category: 'icebreakers', subcategory: 'would-you-rather', type: 'hybrid', intensity: 2, text: '¿Preferirías conocer todos los defectos de alguien antes o descubrirlos poco a poco?', options: opt('antes', 'poco a poco', 'un poco de ambos', 'prefiero no saberlo') },

  // romantic
  { category: 'romantic', subcategory: 'sweet-moments', type: 'multiple_choice', intensity: 1, text: '¿Qué detalle simple te hace sentir cuidado sin que te lo digan?', options: opt('que recuerden algo que dije', 'que me guarden comida', 'un mensaje a media tarde', 'que me esperen despiertos') },
  { category: 'romantic', subcategory: 'sweet-moments', type: 'free_text', intensity: 2, text: '¿Qué costumbre pequeña de pareja te gustaría tener para siempre?' },
  { category: 'romantic', subcategory: 'memories', type: 'hybrid', intensity: 3, text: '¿Qué tipo de recuerdo prefieres construir antes que cualquier otro?', options: opt('uno divertido', 'uno tierno', 'uno de superar algo juntos', 'uno espontáneo') },
  { category: 'romantic', subcategory: 'future-together', type: 'multiple_choice', intensity: 3, text: '¿Qué prefieres planear con calma antes de dar un paso grande?', options: opt('las finanzas', 'donde vivir', 'las metas personales', 'nada, prefiero improvisar') },
  { category: 'romantic', subcategory: 'future-together', type: 'free_text', intensity: 4, text: '¿Qué tendría que pasar para que sientas que ya es momento de comprometerte más?' },
  { category: 'romantic', subcategory: 'love-language', type: 'hybrid', intensity: 2, text: '¿Qué te cuesta más dar aunque sepas que tu pareja lo necesita?', options: opt('palabras de afirmación', 'tiempo sin distracciones', 'contacto físico', 'gestos de cuidado') },

  // sexy-questions
  { category: 'sexy-questions', subcategory: 'light', type: 'multiple_choice', intensity: 2, text: '¿Qué gesto sutil te parece más seductor sin que sea evidente?', options: opt('una mirada sostenida', 'una sonrisa lenta', 'un roce casual', 'un comentario al oído') },
  { category: 'sexy-questions', subcategory: 'light', type: 'free_text', intensity: 2, text: '¿Qué te hace sentir más deseado en un momento tranquilo y sin prisa?' },
  { category: 'sexy-questions', subcategory: 'flirty', type: 'hybrid', intensity: 3, text: '¿Qué tipo de insinuación te resulta más difícil de ignorar?', options: opt('un mensaje con doble sentido', 'una mirada directa', 'un piropo inesperado', 'un silencio cargado de tensión') },
  { category: 'sexy-questions', subcategory: 'flirty', type: 'multiple_choice', intensity: 3, text: '¿Qué prefieres que pase primero cuando hay química evidente?', options: opt('que lo digan en voz alta', 'que se note sin palabras', 'que alguien dé el primer paso', 'que se quede en juego') },
  { category: 'sexy-questions', subcategory: 'spicy', type: 'free_text', intensity: 4, text: '¿Qué situación cotidiana se vuelve mucho más intensa si hay deseo de por medio?' },
  { category: 'sexy-questions', subcategory: 'savage', type: 'hybrid', intensity: 5, text: '¿Qué tan dispuesto estás a proponer algo arriesgado si sabes que tu pareja diría que sí?', options: opt('totalmente dispuesto', 'lo pienso pero lo digo', 'prefiero que lo proponga el otro', 'depende del momento') },

  // deep-talk
  { category: 'deep-talk', subcategory: 'values', type: 'multiple_choice', intensity: 3, text: '¿Qué valor tuyo no estás dispuesto a negociar ni por amor?', options: opt('la honestidad', 'la lealtad', 'mi independencia', 'el respeto mutuo') },
  { category: 'deep-talk', subcategory: 'fears', type: 'free_text', intensity: 4, text: '¿Qué miedo callas frente a tu pareja por no parecer vulnerable?' },
  { category: 'deep-talk', subcategory: 'dreams', type: 'hybrid', intensity: 3, text: '¿Qué sueño tuyo sientes que has postergado más tiempo del que quisieras?', options: opt('uno profesional', 'uno personal', 'uno creativo', 'uno relacionado con viajar') },
  { category: 'deep-talk', subcategory: 'dreams', type: 'multiple_choice', intensity: 2, text: '¿Qué necesitas más de tu pareja cuando persigues algo difícil?', options: opt('paciencia', 'palabras de aliento', 'espacio para intentarlo solo', 'ayuda práctica') },
  { category: 'deep-talk', subcategory: 'identity', type: 'free_text', intensity: 4, text: '¿Qué parte de ti cambió más desde tu última relación importante?' },
  { category: 'deep-talk', subcategory: 'identity', type: 'hybrid', intensity: 3, text: '¿Qué versión de ti sale solo cuando te sientes completamente seguro?', options: opt('la más juguetona', 'la más honesta', 'la más vulnerable', 'la más relajada') },

  // relationship
  { category: 'relationship', subcategory: 'communication', type: 'multiple_choice', intensity: 3, text: '¿Qué te cuesta más comunicar aunque sea importante?', options: opt('una molestia pequeña', 'una necesidad emocional', 'un límite claro', 'una expectativa futura') },
  { category: 'relationship', subcategory: 'communication', type: 'free_text', intensity: 3, text: '¿Qué tema evitas hablar con tu pareja aunque sabes que deberías?' },
  { category: 'relationship', subcategory: 'trust', type: 'hybrid', intensity: 3, text: '¿Qué gesto pequeño reconstruye más rápido la confianza después de un error?', options: opt('una disculpa clara', 'cambios visibles', 'tiempo y constancia', 'hablarlo a fondo') },
  { category: 'relationship', subcategory: 'boundaries', type: 'multiple_choice', intensity: 3, text: '¿Qué límite tuyo es innegociable aunque la otra persona insista?', options: opt('mi tiempo a solas', 'mi privacidad', 'mis amistades', 'mis decisiones económicas') },
  { category: 'relationship', subcategory: 'boundaries', type: 'free_text', intensity: 4, text: '¿Qué límite cediste alguna vez y te arrepentiste después?' },
  { category: 'relationship', subcategory: 'conflict', type: 'hybrid', intensity: 4, text: '¿Qué necesitas justo después de una pelea fuerte para volver a sentirte en paz?', options: opt('espacio en silencio', 'un abrazo', 'hablarlo de inmediato', 'tiempo y después hablarlo') },

  // fun-challenges
  { category: 'fun-challenges', subcategory: 'dares', type: 'multiple_choice', intensity: 2, text: '¿Qué reto ligero aceptarías sin pensarlo si te lo propone tu pareja?', options: opt('cantar algo en público', 'bailar sin música', 'contar un secreto chico', 'imitar a alguien') },
  { category: 'fun-challenges', subcategory: 'dares', type: 'free_text', intensity: 3, text: '¿Qué reto te daría vergüenza al principio pero terminarías disfrutando?' },
  { category: 'fun-challenges', subcategory: 'missions', type: 'hybrid', intensity: 2, text: '¿Qué misión corta de pareja te gustaría intentar este mes?', options: opt('probar algo nuevo juntos', 'desconectarse del celular un día', 'hacer un plan sorpresa', 'aprender algo en equipo') },
  { category: 'fun-challenges', subcategory: 'roleplay', type: 'multiple_choice', intensity: 3, text: '¿Qué papel te gustaría interpretar por una noche solo por diversión?', options: opt('alguien muy seguro', 'alguien misterioso', 'alguien torpe y gracioso', 'alguien completamente distinto a ti') },
  { category: 'fun-challenges', subcategory: 'chaos', type: 'free_text', intensity: 3, text: '¿Qué plan improvisado terminó siendo mejor de lo que esperabas?' },
  { category: 'fun-challenges', subcategory: 'chaos', type: 'hybrid', intensity: 4, text: '¿Qué tan lejos llegarías por una anécdota divertida con tu pareja?', options: opt('bastante lejos', 'hasta cierto punto', 'solo si es seguro', 'prefiero planearlo todo') },

  // preferences
  { category: 'preferences', subcategory: 'dates', type: 'multiple_choice', intensity: 1, text: '¿Qué tipo de cita te deja con más ganas de repetir?', options: opt('una activa al aire libre', 'una tranquila en casa', 'una cultural', 'una de comida y conversación') },
  { category: 'preferences', subcategory: 'dates', type: 'free_text', intensity: 2, text: '¿Qué detalle arruina más fácil una cita que por lo demás iba bien?' },
  { category: 'preferences', subcategory: 'food', type: 'hybrid', intensity: 1, text: '¿Qué tipo de comida compartirías sin dudarlo en una cena especial?', options: opt('algo casero', 'algo exótico', 'comida rápida sin pena', 'algo que cocinen juntos') },
  { category: 'preferences', subcategory: 'lifestyle', type: 'multiple_choice', intensity: 2, text: '¿Qué tan importante es para ti compartir el mismo ritmo de vida con tu pareja?', options: opt('muy importante', 'algo importante', 'poco importante', 'no me importa mientras nos respetemos') },
  { category: 'preferences', subcategory: 'lifestyle', type: 'free_text', intensity: 2, text: '¿Qué hábito de tu pareja te gustaría adoptar para ti mismo?' },
  { category: 'preferences', subcategory: 'gifts', type: 'hybrid', intensity: 2, text: '¿Qué tipo de regalo prefieres recibir en una fecha importante?', options: opt('algo hecho a mano', 'una experiencia', 'algo práctico', 'algo simbólico') },

  // scenarios
  { category: 'scenarios', subcategory: 'dream-date', type: 'multiple_choice', intensity: 2, text: '¿Qué escenario describe mejor tu cita ideal de aniversario?', options: opt('una escapada de un día', 'una cena íntima en casa', 'una experiencia nueva juntos', 'algo simple pero significativo') },
  { category: 'scenarios', subcategory: 'weekend-plan', type: 'free_text', intensity: 1, text: '¿Qué fin de semana perfecto te gustaría repetir varias veces al año?' },
  { category: 'scenarios', subcategory: 'weekend-plan', type: 'hybrid', intensity: 2, text: '¿Qué tan flexible eres con los planes de fin de semana?', options: opt('muy flexible', 'prefiero tener un plan fijo', 'depende de mi semana', 'me adapto a lo que decida el otro') },
  { category: 'scenarios', subcategory: 'vacation-mode', type: 'multiple_choice', intensity: 2, text: '¿Qué tipo de destino elegirías para un viaje sorpresa?', options: opt('playa', 'montaña', 'ciudad nueva', 'cualquiera con tal de ir contigo') },
  { category: 'scenarios', subcategory: 'home-vs-out', type: 'free_text', intensity: 2, text: '¿Qué necesitas en casa para sentir que es un buen refugio para los dos?' },
  { category: 'scenarios', subcategory: 'home-vs-out', type: 'hybrid', intensity: 1, text: '¿Qué prefieres en una noche libre sin planes previos?', options: opt('quedarme en casa', 'salir aunque sea poco', 'decidirlo juntos en el momento', 'depende del día que tuve') },

  // hot-takes
  { category: 'hot-takes', subcategory: 'opinions', type: 'multiple_choice', intensity: 3, text: '¿Con cuál de estas frases sobre el amor te identificas más?', options: opt('el amor se demuestra con acciones', 'las palabras también cuentan mucho', 'el tiempo compartido lo dice todo', 'el respeto es la base de todo') },
  { category: 'hot-takes', subcategory: 'opinions', type: 'free_text', intensity: 3, text: '¿Qué opinión sobre las relaciones cambiaste por completo con la experiencia?' },
  { category: 'hot-takes', subcategory: 'debates', type: 'hybrid', intensity: 3, text: '¿Qué debate de pareja te parece que casi nunca tiene una solución única?', options: opt('quién cede más', 'cómo repartir el dinero', 'cuánto tiempo pasar separados', 'cómo manejar a la familia') },
  { category: 'hot-takes', subcategory: 'controversial', type: 'free_text', intensity: 4, text: '¿Qué creencia poco popular sobre el amor defenderías aunque te critiquen?' },
  { category: 'hot-takes', subcategory: 'red-flags', type: 'multiple_choice', intensity: 4, text: '¿Cuál de estas actitudes te haría dudar más rápido de alguien?', options: opt('que hable mal de sus ex sin matices', 'que minimice tus sentimientos', 'que evite presentarte a su gente', 'que cambie de planes sin avisar') },
  { category: 'hot-takes', subcategory: 'red-flags', type: 'hybrid', intensity: 4, text: '¿Qué comportamiento perdonarías una vez pero no una segunda?', options: opt('una mentira pequeña', 'un olvido importante', 'una falta de respeto leve', 'ninguno, todo merece otra oportunidad') },

  // fantasy
  { category: 'fantasy', subcategory: 'secret-wishes', type: 'multiple_choice', intensity: 3, text: '¿Qué tipo de deseo te resulta más difícil poner en palabras?', options: opt('uno romántico', 'uno sexual', 'uno sobre el futuro', 'uno sobre quién quiero ser') },
  { category: 'fantasy', subcategory: 'secret-wishes', type: 'free_text', intensity: 4, text: '¿Qué deseo no le has contado a nadie por miedo a sonar exagerado?' },
  { category: 'fantasy', subcategory: 'alternate-universe', type: 'hybrid', intensity: 2, text: 'Si pudieras vivir un solo día sin consecuencias, ¿qué harías primero?', options: opt('decir todo lo que pienso', 'tomar un riesgo grande', 'pasar el día con mi pareja sin reglas', 'desaparecer un rato para mí') },
  { category: 'fantasy', subcategory: 'power-dynamics', type: 'multiple_choice', intensity: 4, text: '¿Qué dinámica te llama más la atención cuando hay total confianza?', options: opt('tomar el control', 'dejarme guiar', 'turnarnos', 'negociarlo todo antes de jugar') },
  { category: 'fantasy', subcategory: 'power-dynamics', type: 'free_text', intensity: 5, text: '¿Qué te haría sentir más seguro al explorar una dinámica de poder con tu pareja?' },
  { category: 'fantasy', subcategory: 'what-if', type: 'hybrid', intensity: 3, text: '¿Qué "y si..." sobre tu relación actual te genera más curiosidad imaginar?', options: opt('y si nos hubiéramos conocido antes', 'y si vivimos en otro lugar', 'y si tomamos más riesgos juntos', 'y si nos atrevemos a más') },
];

if (rows.length !== 60) {
  throw new Error(`Se esperaban 60 filas y se generaron ${rows.length}.`);
}

// --- Validacion ---
const normalize = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, '').trim();

const existingNormTexts = new Set(existing.map((q) => normalize(q.text)));
const seenInBatch = new Set();
const errors = [];

for (const [i, row] of rows.entries()) {
  const tag = `#${i + 1} (${row.category}/${row.subcategory})`;
  if (!taxonomy[row.category]) {
    errors.push(`${tag}: categoria invalida`);
    continue;
  }
  if (!taxonomy[row.category].includes(row.subcategory)) {
    errors.push(`${tag}: subcategoria invalida para la categoria`);
    continue;
  }
  if (!['multiple_choice', 'hybrid', 'free_text'].includes(row.type)) {
    errors.push(`${tag}: type invalido`);
    continue;
  }
  if (!Number.isInteger(row.intensity) || row.intensity < 1 || row.intensity > 5) {
    errors.push(`${tag}: intensity invalida`);
    continue;
  }
  if (!row.text || row.text.length > 500) {
    errors.push(`${tag}: text vacio o demasiado largo`);
    continue;
  }
  if (row.type === 'free_text') {
    if (row.options) errors.push(`${tag}: free_text no debe tener options`);
  } else {
    if (!row.options || row.options.length < 2) errors.push(`${tag}: se requieren al menos 2 options`);
  }
  const norm = normalize(row.text);
  if (existingNormTexts.has(norm)) {
    errors.push(`${tag}: duplicado contra existentes`);
  }
  if (seenInBatch.has(norm)) {
    errors.push(`${tag}: duplicado dentro del batch`);
  }
  seenInBatch.add(norm);
}

if (errors.length > 0) {
  console.error('Errores de validacion:');
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

const finalRows = rows.map((r) => ({
  type: r.type,
  category: r.category,
  subcategory: r.subcategory,
  intensity: r.intensity,
  text: r.text,
  options: r.options ?? null,
  couple_id: null,
  is_active: true,
}));

fs.writeFileSync('preguntas_finales.json', `${JSON.stringify(finalRows, null, 2)}\n`, 'utf8');

const porCategoria = {};
for (const r of finalRows) porCategoria[r.category] = (porCategoria[r.category] ?? 0) + 1;

console.log('OK: 60 preguntas validas generadas.');
console.log('Distribucion por categoria:', porCategoria);
