import fs from 'node:fs';
import path from 'node:path';

let XLSX = null;
try {
  XLSX = await import('../app/node_modules/xlsx/xlsx.mjs');
} catch {
  console.warn('xlsx no disponible (node_modules no instalado); se omite la salida .xlsx.');
}

// Segundo lote de preguntas globales (couple_id = NULL), continua la numeracion
// de scripts/generate_upload_questions.mjs (question_id _001.._020 por categoria).
// 6 preguntas nuevas por categoria (10 categorias) = 60 preguntas, cubriendo
// todas las subcategorias de app/src/shared/catalog/question-taxonomy.ts.

const outDir = path.resolve('uploads');
fs.mkdirSync(outDir, { recursive: true });

const rows = [];

function add(questionId, type, category, subcategory, intensity, text, options = []) {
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
add('global_icebreakers_021', 'multiple_choice', 'icebreakers', 'quick-picks', 1, '¿Qué actitud tuya ayuda más a romper el hielo con alguien nuevo?', ['Mi curiosidad', 'Mi sentido del humor', 'Mi calma', 'Mi honestidad directa']);
add('global_icebreakers_022', 'hybrid', 'icebreakers', 'quick-picks', 1, 'Si tuvieras que resumir tu forma de conocer gente en una palabra, ¿cuál sería?', ['Curiosa', 'Divertida', 'Cautelosa', 'Otra']);
add('global_icebreakers_023', 'multiple_choice', 'icebreakers', 'first-impressions', 1, '¿Qué detalle de una conversación inicial te hace bajar la guardia?', ['Que me haga preguntas reales', 'Que se ría fácil', 'Que sea paciente', 'Que sea claro desde el inicio']);
add('global_icebreakers_024', 'hybrid', 'icebreakers', 'first-impressions', 2, '¿Qué primera señal te hace pensar que vale la pena seguir hablando con alguien?', ['Su forma de escuchar', 'Su energía', 'Su honestidad', 'Otra']);
add('global_icebreakers_025', 'free_text', 'icebreakers', 'daily-habits', 2, '¿Qué pequeño ritual tuyo del día a día te gustaría compartir con alguien especial?');
add('global_icebreakers_026', 'multiple_choice', 'icebreakers', 'would-you-rather', 2, '¿Qué preferirías para conocer mejor a alguien nuevo?', ['Una tarde de preguntas', 'Una actividad al aire libre', 'Una cena sin prisa', 'Un juego de mesa']);

// romantic
add('global_romantic_021', 'multiple_choice', 'romantic', 'sweet-moments', 1, '¿Qué pequeño gesto diario te hace sentir profundamente querido?', ['Un mensaje inesperado', 'Un abrazo sin motivo', 'Que me guarden algo rico', 'Que me pregunten cómo estoy']);
add('global_romantic_022', 'hybrid', 'romantic', 'sweet-moments', 2, '¿Qué momento cotidiano se vuelve especial cuando lo compartes con la persona correcta?', ['Cocinar algo simple', 'Ver una serie', 'Caminar sin rumbo', 'Otro']);
add('global_romantic_023', 'multiple_choice', 'romantic', 'memories', 2, '¿Qué tipo de recuerdo te gustaría construir este año?', ['Un viaje pequeño', 'Una tradición nueva', 'Una anécdota graciosa', 'Un logro compartido']);
add('global_romantic_024', 'hybrid', 'romantic', 'memories', 2, '¿Qué recuerdo cotidiano crees que vas a valorar más con el tiempo?', ['Las conversaciones nocturnas', 'Los desayunos lentos', 'Las risas tontas', 'Otro']);
add('global_romantic_025', 'free_text', 'romantic', 'future-together', 3, '¿Qué tradición te gustaría empezar a construir con tu pareja?');
add('global_romantic_026', 'multiple_choice', 'romantic', 'love-language', 3, '¿Qué gesto de cariño te cuesta más pedir aunque lo necesites?', ['Que me abracen más', 'Que me digan lo que sienten', 'Que me den tiempo de calidad', 'Que me ayuden sin pedirlo']);

// sexy-questions
add('global_sexy_questions_021', 'multiple_choice', 'sexy-questions', 'light', 2, '¿Qué gesto pequeño te genera más chispa sin ser obvio?', ['Una mirada sostenida', 'Un roce casual', 'Un comentario juguetón', 'Una sonrisa lenta']);
add('global_sexy_questions_022', 'hybrid', 'sexy-questions', 'light', 2, '¿Qué prefieres para subir la temperatura de a poco?', ['Mensajes con doble sentido', 'Cercanía física suave', 'Un cumplido directo', 'Otra cosa']);
add('global_sexy_questions_023', 'multiple_choice', 'sexy-questions', 'flirty', 3, '¿Qué tipo de coqueteo disfrutas más cuando ya hay confianza?', ['El juguetón', 'El intenso', 'El sutil', 'El directo']);
add('global_sexy_questions_024', 'hybrid', 'sexy-questions', 'flirty', 3, '¿Qué te resulta más seductor en el momento justo antes de un beso?', ['El silencio cómplice', 'Una broma cercana', 'La tensión que sube despacio', 'Otra cosa']);
add('global_sexy_questions_025', 'free_text', 'sexy-questions', 'spicy', 4, '¿Qué detalle sutil te hace sentir que la noche va a ponerse más intensa?');
add('global_sexy_questions_026', 'multiple_choice', 'sexy-questions', 'savage', 5, '¿Qué te atrae más cuando la confianza y el deseo están al máximo?', ['Tomar la iniciativa', 'Dejarte llevar por completo', 'Improvisar sin plan', 'Marcar el ritmo tú']);

// deep-talk
add('global_deep_talk_021', 'multiple_choice', 'deep-talk', 'values', 3, '¿Qué valor te cuesta más ver comprometido en una relación?', ['El respeto', 'La honestidad', 'La lealtad', 'La libertad']);
add('global_deep_talk_022', 'hybrid', 'deep-talk', 'values', 3, '¿Qué principio tuyo se volvió más firme con el tiempo?', ['Poner límites claros', 'Elegir mi paz', 'Ser coherente', 'Otro']);
add('global_deep_talk_023', 'multiple_choice', 'deep-talk', 'fears', 4, '¿Qué miedo se activa más cuando te importa mucho alguien?', ['A no ser suficiente', 'A que se aleje', 'A depender demasiado', 'A repetir errores pasados']);
add('global_deep_talk_024', 'hybrid', 'deep-talk', 'fears', 4, '¿Qué te asusta más admitir cuando te sientes vulnerable?', ['Que necesito ayuda', 'Que tengo miedo', 'Que quiero más cercanía', 'Otra cosa']);
add('global_deep_talk_025', 'free_text', 'deep-talk', 'dreams', 4, '¿Qué meta personal sientes que todavía no te atreves a decir en voz alta?');
add('global_deep_talk_026', 'multiple_choice', 'deep-talk', 'identity', 4, '¿Qué parte de ti sientes que solo aparece con la persona correcta?', ['Mi lado más tierno', 'Mi lado más libre', 'Mi lado más honesto', 'Mi lado más juguetón']);

// relationship
add('global_relationship_021', 'multiple_choice', 'relationship', 'communication', 3, '¿Qué necesitas más cuando algo te incomoda en la relación?', ['Que me pregunten', 'Espacio para pensar', 'Hablarlo enseguida', 'Que noten el cambio']);
add('global_relationship_022', 'hybrid', 'relationship', 'communication', 3, '¿Qué forma de comunicarse te hace sentir más en equipo?', ['Hablar sin rodeos', 'Escuchar sin interrumpir', 'Resolver juntos', 'Otra']);
add('global_relationship_023', 'multiple_choice', 'relationship', 'trust', 4, '¿Qué acción construye confianza más rápido para ti?', ['Cumplir lo prometido', 'Ser transparente', 'Incluirme en decisiones', 'Mantener la calma']);
add('global_relationship_024', 'hybrid', 'relationship', 'trust', 4, '¿Qué gesto pequeño reafirma tu confianza en alguien día a día?', ['Que avisen si algo cambia', 'Que sean puntuales con su palabra', 'Que compartan lo importante', 'Otra cosa']);
add('global_relationship_025', 'free_text', 'relationship', 'boundaries', 4, '¿Qué límite personal te ha costado más aprender a poner con claridad?');
add('global_relationship_026', 'multiple_choice', 'relationship', 'conflict', 4, '¿Qué prefieres hacer justo después de una discusión fuerte?', ['Tomar distancia breve', 'Hablarlo de inmediato', 'Un gesto de cariño', 'Dejar pasar un rato']);

// fun-challenges
add('global_fun_challenges_021', 'multiple_choice', 'fun-challenges', 'dares', 2, '¿Qué reto corto aceptarías sin pensarlo dos veces?', ['Cantar algo random', 'Contar un secreto chico', 'Bailar improvisado', 'Hacer una imitación']);
add('global_fun_challenges_022', 'hybrid', 'fun-challenges', 'dares', 2, '¿Qué tipo de reto te da más risa nerviosa?', ['Uno que me exponga un poco', 'Uno físico', 'Uno de decir la verdad', 'Otro']);
add('global_fun_challenges_023', 'multiple_choice', 'fun-challenges', 'missions', 3, '¿Qué misión en pareja les daría más buenas historias para contar?', ['Explorar un lugar nuevo', 'Hacer algo fuera de lo común', 'Cumplir un reto random', 'Ayudar a un desconocido']);
add('global_fun_challenges_024', 'hybrid', 'fun-challenges', 'missions', 3, '¿Qué tipo de misión secreta te gustaría cumplir juntos?', ['Una sorpresa planeada', 'Un reto espontáneo', 'Algo creativo', 'Otra cosa']);
add('global_fun_challenges_025', 'free_text', 'fun-challenges', 'roleplay', 3, '¿Qué personaje o escena te divertiría más recrear con tu pareja?');
add('global_fun_challenges_026', 'multiple_choice', 'fun-challenges', 'chaos', 3, '¿Qué tanto caos estás dispuesto a aceptar por una buena anécdota?', ['Bastante, me encanta', 'Un poco, con límites', 'Casi nada', 'Depende del día']);

// preferences
add('global_preferences_021', 'multiple_choice', 'preferences', 'dates', 1, '¿Qué tipo de cita te deja con ganas de repetir?', ['Una activa', 'Una tranquila', 'Una espontánea', 'Una muy planeada']);
add('global_preferences_022', 'hybrid', 'preferences', 'dates', 2, '¿Qué detalle hace que una cita se sienta cuidada?', ['Que piensen en mis gustos', 'Que haya buena conversación', 'Que fluya sin apuro', 'Otro']);
add('global_preferences_023', 'multiple_choice', 'preferences', 'food', 1, '¿Qué plan de comida prefieres para una noche especial?', ['Cocinar en casa', 'Probar algo nuevo afuera', 'Pedir delivery y relajarse', 'Ir a un lugar favorito']);
add('global_preferences_024', 'hybrid', 'preferences', 'food', 2, '¿Qué te hace disfrutar más una comida compartida?', ['La conversación', 'El lugar', 'Probar algo distinto', 'Otra cosa']);
add('global_preferences_025', 'free_text', 'preferences', 'lifestyle', 2, '¿Qué parte de tu rutina te gustaría que tu pareja conociera mejor?');
add('global_preferences_026', 'multiple_choice', 'preferences', 'gifts', 2, '¿Qué tipo de regalo sientes que dice más sobre la persona que lo da?', ['El hecho a mano', 'El muy pensado', 'El sorpresivo', 'El práctico']);

// scenarios
add('global_scenarios_021', 'multiple_choice', 'scenarios', 'dream-date', 2, '¿Qué escenario harías realidad si el dinero no fuera problema?', ['Un viaje sorpresa', 'Una cena exclusiva', 'Una experiencia única', 'Un fin de semana fuera']);
add('global_scenarios_022', 'hybrid', 'scenarios', 'dream-date', 3, '¿Qué elemento no puede faltar en una cita que quieras recordar siempre?', ['Complicidad', 'Un detalle inesperado', 'Buena energía', 'Otro']);
add('global_scenarios_023', 'multiple_choice', 'scenarios', 'weekend-plan', 1, '¿Qué plan de fin de semana te recarga más?', ['Uno sin agenda', 'Uno con actividad física', 'Uno social', 'Uno muy en pareja']);
add('global_scenarios_024', 'hybrid', 'scenarios', 'weekend-plan', 2, '¿Qué prefieres cuando el finde se siente corto?', ['Aprovechar cada hora', 'Ir con calma', 'Hacer solo lo esencial', 'Otra cosa']);
add('global_scenarios_025', 'free_text', 'scenarios', 'vacation-mode', 2, '¿Qué tipo de viaje te gustaría vivir al menos una vez en pareja?');
add('global_scenarios_026', 'multiple_choice', 'scenarios', 'home-vs-out', 1, '¿Qué te convence más de quedarte en casa un viernes?', ['El descanso', 'La intimidad', 'Ahorrar energía', 'Evitar planes forzados']);

// hot-takes
add('global_hot_takes_021', 'multiple_choice', 'hot-takes', 'opinions', 3, '¿Qué opinión tuya casi nunca cambia pase lo que pase?', ['Sobre el respeto', 'Sobre la honestidad', 'Sobre el esfuerzo', 'Sobre la lealtad']);
add('global_hot_takes_022', 'hybrid', 'hot-takes', 'opinions', 3, '¿Qué tema te hace tomar postura rápido en una charla?', ['Valores personales', 'Formas de tratar a otros', 'Prioridades de vida', 'Otro']);
add('global_hot_takes_023', 'multiple_choice', 'hot-takes', 'debates', 3, '¿Qué prefieres cuando no están de acuerdo en algo importante?', ['Debatirlo a fondo', 'Buscar un punto medio', 'Dejarlo reposar', 'Pedir otra opinión']);
add('global_hot_takes_024', 'hybrid', 'hot-takes', 'debates', 4, '¿Qué te hace disfrutar un buen desacuerdo en vez de temerle?', ['Que haya respeto', 'Que se aprenda algo', 'Que no se vuelva personal', 'Otra cosa']);
add('global_hot_takes_025', 'free_text', 'hot-takes', 'controversial', 4, '¿Qué opinión tuya te ha costado defender frente a otros?');
add('global_hot_takes_026', 'multiple_choice', 'hot-takes', 'red-flags', 4, '¿Qué actitud te hace dudar de alguien casi de inmediato?', ['La falta de empatía', 'El doble discurso', 'La necesidad de controlar', 'La poca responsabilidad']);

// fantasy
add('global_fantasy_021', 'multiple_choice', 'fantasy', 'secret-wishes', 3, '¿Qué deseo guardado te gustaría animarte a compartir pronto?', ['Uno romántico', 'Uno aventurero', 'Uno personal', 'Uno atrevido']);
add('global_fantasy_022', 'hybrid', 'fantasy', 'secret-wishes', 3, '¿Qué necesitas sentir para atreverte a contar un deseo íntimo?', ['Mucha confianza', 'Que no me juzguen', 'El momento correcto', 'Otra cosa']);
add('global_fantasy_023', 'multiple_choice', 'fantasy', 'alternate-universe', 2, '¿Qué versión distinta de tu vida te daría curiosidad vivir un rato?', ['Una más audaz', 'Una más simple', 'Una más creativa', 'Una más libre']);
add('global_fantasy_024', 'hybrid', 'fantasy', 'alternate-universe', 3, '¿Qué cambiarías de tu historia si pudieras reescribir un capítulo?', ['Una decisión importante', 'Un momento de miedo', 'Una despedida', 'Otra cosa']);
add('global_fantasy_025', 'free_text', 'fantasy', 'power-dynamics', 4, '¿Qué te gustaría explorar en una dinámica de control mutuo y consensuado?');
add('global_fantasy_026', 'multiple_choice', 'fantasy', 'what-if', 3, '¿Qué "qué pasaría si" te genera más curiosidad ahora mismo?', ['Si me arriesgo más', 'Si hablo sin filtro', 'Si cambio de rumbo', 'Si me suelto del todo']);

if (rows.length !== 60) {
  throw new Error(`Se esperaban 60 filas y se generaron ${rows.length}.`);
}

const jsonPath = path.join(outDir, 'questions_batch_002_60.json');
fs.writeFileSync(jsonPath, `${JSON.stringify(rows, null, 2)}\n`, 'utf8');

if (XLSX) {
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Preguntas');
  const xlsxBuffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
  fs.writeFileSync(path.join(outDir, 'questions_batch_002_60.xlsx'), xlsxBuffer);
}

console.log(`Generadas ${rows.length} preguntas.`);
console.log(jsonPath);
