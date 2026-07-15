import fs from 'node:fs';
import path from 'node:path';

const existingPath = path.resolve('uploads/questions_20_por_categoria.json');
const existing = JSON.parse(fs.readFileSync(existingPath, 'utf8'));
const normalize = (s) => s.trim().toLowerCase().replace(/\s+/g, ' ');
const existingTexts = new Set(existing.map((q) => normalize(q.text)));
const existingIds = new Set(existing.map((q) => q.question_id));

const outDir = path.resolve('uploads');
fs.mkdirSync(outDir, { recursive: true });

const rows = [];

function add(questionId, type, category, subcategory, intensity, text, options = []) {
  if (existingIds.has(questionId)) {
    throw new Error(`question_id duplicado contra corpus existente: ${questionId}`);
  }
  if (existingTexts.has(normalize(text))) {
    throw new Error(`Texto duplicado contra corpus existente: ${text}`);
  }
  const seenText = normalize(text);
  if (rows.some((r) => normalize(r.text) === seenText)) {
    throw new Error(`Texto duplicado dentro del batch nuevo: ${text}`);
  }
  rows.push({
    question_id: questionId,
    is_example: false,
    type,
    category,
    subcategory,
    intensity,
    text,
    option_1: options[0] ?? '',
    option_2: options[1] ?? '',
    option_3: options[2] ?? '',
    option_4: options[3] ?? '',
  });
}

// icebreakers
add('global_icebreakers_021', 'multiple_choice', 'icebreakers', 'quick-picks', 1, '¿Qué te hace sentir más cómodo al conocer gente nueva?', ['Un ambiente relajado', 'Tener un tema de conversación', 'Que me hagan reír', 'Ir con alguien conocido']);
add('global_icebreakers_022', 'hybrid', 'icebreakers', 'quick-picks', 1, 'Si tuvieras cinco minutos para caer bien a alguien, ¿qué usarías?', ['Mi sentido del humor', 'Mi curiosidad', 'Mi calma', 'Otra cosa']);
add('global_icebreakers_023', 'multiple_choice', 'icebreakers', 'first-impressions', 2, '¿Qué gesto pequeño te deja mejor impresión al inicio?', ['Que me mire a los ojos', 'Que recuerde algo que dije', 'Que sea puntual', 'Que sonría fácil']);
add('global_icebreakers_024', 'hybrid', 'icebreakers', 'first-impressions', 2, '¿Qué primera señal te hace bajar la guardia más rápido?', ['Que sea honesto', 'Que sea gracioso', 'Que sea tranquilo', 'Otra']);
add('global_icebreakers_025', 'free_text', 'icebreakers', 'daily-habits', 2, '¿Qué pequeño ritual tuyo del día a día te gustaría que alguien llegara a conocer bien?');
add('global_icebreakers_026', 'free_text', 'icebreakers', 'would-you-rather', 2, 'Si tuvieras que elegir entre una primera cita perfecta o una totalmente inesperada, ¿cuál preferirías y por qué?');

// romantic
add('global_romantic_021', 'multiple_choice', 'romantic', 'sweet-moments', 1, '¿Qué pequeño detalle diario te hace sentir más querido sin que sea gran cosa?', ['Un mensaje al despertar', 'Un abrazo sin motivo', 'Que me guarden algo rico', 'Que me pregunten cómo estuvo mi día']);
add('global_romantic_022', 'hybrid', 'romantic', 'sweet-moments', 2, '¿Qué gesto tierno repetirías todos los días si pudieras?', ['Despertar abrazados', 'Una llamada corta', 'Una nota escondida', 'Otro']);
add('global_romantic_023', 'multiple_choice', 'romantic', 'memories', 2, '¿Qué tipo de recuerdo te gustaría construir este año?', ['Uno espontáneo', 'Uno planeado con cariño', 'Uno que nos haga reír después', 'Uno que marque un antes y un después']);
add('global_romantic_024', 'hybrid', 'romantic', 'memories', 3, '¿Qué detalle de un buen recuerdo compartido sueles guardar más?', ['Una frase dicha', 'Una foto', 'Una canción', 'Otro']);
add('global_romantic_025', 'free_text', 'romantic', 'future-together', 3, '¿Qué tradición pequeña te gustaría crear con alguien a largo plazo?');
add('global_romantic_026', 'free_text', 'romantic', 'love-language', 3, '¿Qué forma de cariño te cuesta más recibir aunque la desees mucho?');

// sexy-questions
add('global_sexy_questions_021', 'multiple_choice', 'sexy-questions', 'light', 2, '¿Qué te genera más tensión buena al principio de algo?', ['Una mirada sostenida', 'Un roce accidental', 'Un mensaje con doble sentido', 'Un silencio cómplice']);
add('global_sexy_questions_022', 'hybrid', 'sexy-questions', 'light', 2, '¿Qué gesto sutil te parece más seductor sin decir nada?', ['Morderse el labio', 'Acercarse despacio', 'Sonreír de lado', 'Otro']);
add('global_sexy_questions_023', 'multiple_choice', 'sexy-questions', 'flirty', 3, '¿Qué forma de coquetear te resulta más difícil de ignorar?', ['La directa', 'La juguetona', 'La misteriosa', 'La tierna con picardía']);
add('global_sexy_questions_024', 'hybrid', 'sexy-questions', 'flirty', 3, '¿Qué prefieres cuando alguien te tira indirectas?', ['Que sean obvias', 'Que sean sutiles', 'Que se animen a decirlo claro', 'Otra']);
add('global_sexy_questions_025', 'free_text', 'sexy-questions', 'spicy', 4, '¿Qué detalle en un momento íntimo te hace sentir que la conexión es real y no solo física?');
add('global_sexy_questions_026', 'free_text', 'sexy-questions', 'savage', 5, '¿Qué límite tuyo te gustaría que se respetara siempre, incluso en el juego más intenso?');

// deep-talk
add('global_deep_talk_021', 'multiple_choice', 'deep-talk', 'values', 3, '¿Qué valor no estás dispuesto a negociar por nadie?', ['La honestidad', 'El respeto', 'La lealtad', 'La libertad']);
add('global_deep_talk_022', 'hybrid', 'deep-talk', 'values', 3, '¿Qué principio tuyo se pone a prueba más seguido?', ['La paciencia', 'La sinceridad', 'El compromiso', 'Otro']);
add('global_deep_talk_023', 'multiple_choice', 'deep-talk', 'fears', 4, '¿Qué miedo te frena más al abrirte con alguien?', ['A no ser suficiente', 'A que me dejen', 'A que me juzguen', 'A perder mi independencia']);
add('global_deep_talk_024', 'hybrid', 'deep-talk', 'fears', 4, '¿Qué haces normalmente cuando un miedo aparece en una relación?', ['Lo hablo enseguida', 'Lo pienso antes de decirlo', 'Lo evito un rato', 'Otra cosa']);
add('global_deep_talk_025', 'free_text', 'deep-talk', 'dreams', 3, '¿Qué sueño tuyo sientes que aún no le has contado a nadie con todos los detalles?');
add('global_deep_talk_026', 'free_text', 'deep-talk', 'identity', 4, '¿Qué parte de ti sientes que cambia según con quién estás, y cuál se mantiene siempre igual?');

// relationship
add('global_relationship_021', 'multiple_choice', 'relationship', 'communication', 3, '¿Qué te ayuda más a decir algo incómodo sin miedo?', ['Sentirme escuchado', 'Elegir el momento', 'Ir directo al punto', 'Tener confianza previa']);
add('global_relationship_022', 'hybrid', 'relationship', 'communication', 3, '¿Qué prefieres cuando algo te molesta?', ['Decirlo apenas pasa', 'Pensarlo un poco antes', 'Esperar el momento correcto', 'Otra cosa']);
add('global_relationship_023', 'multiple_choice', 'relationship', 'trust', 4, '¿Qué acción construye más confianza con el tiempo?', ['Cumplir lo que dices', 'Ser transparente', 'Estar presente', 'Admitir errores']);
add('global_relationship_024', 'hybrid', 'relationship', 'trust', 4, '¿Qué te cuesta más confiar plenamente?', ['Compartir mis dudas', 'Dejar el control', 'Mostrar mis errores', 'Otra cosa']);
add('global_relationship_025', 'free_text', 'relationship', 'boundaries', 3, '¿Qué límite tuyo te costó más aprender a poner en una relación?');
add('global_relationship_026', 'free_text', 'relationship', 'conflict', 4, '¿Qué necesitas de la otra persona justo después de una pelea fuerte?');

// fun-challenges
add('global_fun_challenges_021', 'multiple_choice', 'fun-challenges', 'dares', 2, '¿Qué reto corto aceptarías sin pensarlo mucho?', ['Cantar una estrofa', 'Contar un secreto chico', 'Imitar a alguien', 'Bailar 10 segundos']);
add('global_fun_challenges_022', 'hybrid', 'fun-challenges', 'dares', 2, '¿Qué tipo de dare te saca más risa aunque te dé pena?', ['Los físicos', 'Los verbales', 'Los de actuación', 'Otro']);
add('global_fun_challenges_023', 'multiple_choice', 'fun-challenges', 'missions', 3, '¿Qué misión en equipo disfrutarías más ahora mismo?', ['Cocinar algo nuevo juntos', 'Planear una sorpresa', 'Resolver un reto mental', 'Explorar un lugar nuevo']);
add('global_fun_challenges_024', 'hybrid', 'fun-challenges', 'missions', 3, '¿Qué te gustaría lograr como misión de pareja este mes?', ['Una cita distinta', 'Aprender algo juntos', 'Hacer un plan espontáneo', 'Otra cosa']);
add('global_fun_challenges_025', 'free_text', 'fun-challenges', 'roleplay', 3, '¿Qué personaje o versión distinta de ti te gustaría interpretar por una noche?');
add('global_fun_challenges_026', 'free_text', 'fun-challenges', 'chaos', 4, '¿Qué plan sin ningún orden te gustaría vivir al menos una vez con alguien?');

// preferences
add('global_preferences_021', 'multiple_choice', 'preferences', 'dates', 1, '¿Qué tipo de cita te deja con más ganas de repetir?', ['Una tranquila en casa', 'Una activa afuera', 'Una con sorpresa', 'Una para hablar sin apuro']);
add('global_preferences_022', 'hybrid', 'preferences', 'dates', 1, '¿Qué haría perfecta una cita normal para ti?', ['Buena comida', 'Buena conversación', 'Un lugar bonito', 'Otra cosa']);
add('global_preferences_023', 'multiple_choice', 'preferences', 'food', 1, '¿Qué tipo de comida te representa más?', ['La reconfortante', 'La exótica', 'La simple y rica', 'La que compartes en grande']);
add('global_preferences_024', 'hybrid', 'preferences', 'food', 1, '¿Qué prefieres en una cena especial?', ['Algo elaborado', 'Algo casero', 'Probar algo nuevo', 'Otra cosa']);
add('global_preferences_025', 'free_text', 'preferences', 'lifestyle', 2, '¿Qué parte de tu rutina cambiarías primero si empezaras a compartir tu vida con alguien?');
add('global_preferences_026', 'free_text', 'preferences', 'gifts', 2, '¿Qué tipo de regalo pequeño te haría sentir realmente pensado por alguien?');

// scenarios
add('global_scenarios_021', 'multiple_choice', 'scenarios', 'dream-date', 2, 'Si pudieras diseñar la cita perfecta desde cero, ¿qué no faltaría?', ['Buena música', 'Un lugar con vista', 'Tiempo sin apuro', 'Algo hecho a mano']);
add('global_scenarios_022', 'hybrid', 'scenarios', 'dream-date', 2, '¿Qué haría única una cita soñada para ti?', ['Que sea inesperada', 'Que sea íntima', 'Que sea divertida', 'Otra cosa']);
add('global_scenarios_023', 'multiple_choice', 'scenarios', 'weekend-plan', 2, '¿Qué domingo ideal elegirías sin pensarlo?', ['Uno de flojera total', 'Uno de plan al aire libre', 'Uno de proyectos caseros', 'Uno social con amigos']);
add('global_scenarios_024', 'hybrid', 'scenarios', 'weekend-plan', 2, '¿Qué te gustaría que nunca falte en un buen fin de semana?', ['Tiempo juntos', 'Tiempo para mí', 'Algo espontáneo', 'Otra cosa']);
add('global_scenarios_025', 'free_text', 'scenarios', 'vacation-mode', 2, '¿Qué tipo de viaje te gustaría vivir al menos una vez con la persona correcta?');
add('global_scenarios_026', 'free_text', 'scenarios', 'home-vs-out', 2, '¿Qué momento en casa te parece tan bueno como cualquier plan afuera?');

// hot-takes
add('global_hot_takes_021', 'multiple_choice', 'hot-takes', 'opinions', 3, '¿Qué opinión tuya sorprende a la gente cuando la escucha?', ['Sobre relaciones', 'Sobre el trabajo', 'Sobre la vida social', 'Sobre el amor propio']);
add('global_hot_takes_022', 'hybrid', 'hot-takes', 'opinions', 3, '¿Qué tan fácil te resulta cambiar de opinión cuando te dan buenos argumentos?', ['Muy fácil', 'Con algo de resistencia', 'Depende del tema', 'Otra cosa']);
add('global_hot_takes_023', 'multiple_choice', 'hot-takes', 'debates', 3, '¿Qué tipo de tema te gusta debatir más con alguien de confianza?', ['Relaciones', 'Sociedad', 'Gustos personales', 'Decisiones de vida']);
add('global_hot_takes_024', 'hybrid', 'hot-takes', 'debates', 3, '¿Qué buscas cuando entras en un debate con tu pareja?', ['Entenderla mejor', 'Que me entienda', 'Llegar a un acuerdo', 'Otra cosa']);
add('global_hot_takes_025', 'free_text', 'hot-takes', 'controversial', 4, '¿Qué opinión tuya consideras poco popular pero sigues sosteniendo igual?');
add('global_hot_takes_026', 'free_text', 'hot-takes', 'red-flags', 4, '¿Qué comportamiento pequeño terminó siendo una señal de alerta que no viste a tiempo?');

// fantasy
add('global_fantasy_021', 'multiple_choice', 'fantasy', 'secret-wishes', 3, '¿Qué deseo guardado te gustaría animarte a decir pronto?', ['Uno romántico', 'Uno aventurero', 'Uno íntimo', 'Uno sobre el futuro']);
add('global_fantasy_022', 'hybrid', 'fantasy', 'secret-wishes', 3, '¿Qué necesitarías sentir para compartir un deseo muy personal?', ['Mucha confianza', 'Que no me juzguen', 'El momento correcto', 'Otra cosa']);
add('global_fantasy_023', 'multiple_choice', 'fantasy', 'alternate-universe', 2, 'Si vivieras un día totalmente distinto a tu rutina, ¿qué cambiarías primero?', ['Mi forma de vestir', 'Mi forma de hablar', 'Mis decisiones', 'Mi actitud']);
add('global_fantasy_024', 'hybrid', 'fantasy', 'alternate-universe', 2, '¿Qué versión alterna tuya te gustaría explorar por una noche?', ['Más atrevida', 'Más misteriosa', 'Más libre', 'Otra']);
add('global_fantasy_025', 'free_text', 'fantasy', 'power-dynamics', 4, '¿Qué te atrae más de ceder o tomar el control en un juego de pareja, siempre con límites claros?');
add('global_fantasy_026', 'free_text', 'fantasy', 'what-if', 3, '¿Qué escenario imaginario, sin ninguna consecuencia real, te gustaría vivir solo por curiosidad?');

if (rows.length !== 60) {
  throw new Error(`Se esperaban 60 filas y se generaron ${rows.length}.`);
}

const categories = new Set(rows.map((r) => r.category));
if (categories.size !== 10) {
  throw new Error(`Se esperaban 10 categorias cubiertas y se cubrieron ${categories.size}.`);
}

const jsonPath = path.join(outDir, 'questions_60_batch_2026_07_15.json');
fs.writeFileSync(jsonPath, `${JSON.stringify(rows, null, 2)}\n`, 'utf8');

function sqlLiteral(value) {
  return `'${String(value).replace(/'/g, "''")}'`;
}

const sqlValues = rows.map((r) => {
  const options = r.type === 'free_text' ? 'NULL' : `${sqlLiteral(JSON.stringify([r.option_1, r.option_2, r.option_3, r.option_4]))}::jsonb`;
  return `  (${sqlLiteral(r.question_id)}, NULL, ${sqlLiteral(r.type)}, ${sqlLiteral(r.category)}, ${sqlLiteral(r.subcategory)}, ${r.intensity}, ${sqlLiteral(r.text)}, ${options}, true)`;
});

const sql = `-- Batch generado 2026-07-15. Requiere service_role (RLS de questions no permite couple_id NULL via authenticated).
-- Ejecutar contra el proyecto Supabase real de la app (fldwyncytunzadjnsuer), NO contra otros proyectos.
INSERT INTO questions (question_id, couple_id, type, category, subcategory, intensity, text, options, is_active)
VALUES
${sqlValues.join(',\n')}
ON CONFLICT DO NOTHING;
`;
const sqlPath = path.join(outDir, 'questions_60_batch_2026_07_15.sql');
fs.writeFileSync(sqlPath, sql, 'utf8');

console.log(`Generadas ${rows.length} preguntas nuevas en ${categories.size} categorias.`);
console.log(jsonPath);
console.log(sqlPath);
