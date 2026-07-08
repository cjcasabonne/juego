import fs from 'node:fs';
import path from 'node:path';
import * as XLSX from '../app/node_modules/xlsx/xlsx.mjs';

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

// icebreakers (+6)
add('global_icebreakers_021', 'multiple_choice', 'icebreakers', 'quick-picks', 1, '¿Qué te ayuda más a soltar los nervios en una primera conversación?', ['Contar algo gracioso', 'Hacer una pregunta curiosa', 'Quedarme callado un momento', 'Sonreír primero']);
add('global_icebreakers_022', 'hybrid', 'icebreakers', 'first-impressions', 1, '¿Qué detalle de una persona nueva se te queda grabado al instante?', ['Su forma de saludar', 'Su tono de voz', 'Su manera de mirar', 'Otro']);
add('global_icebreakers_023', 'free_text', 'icebreakers', 'daily-habits', 2, '¿Qué pequeño ritual tuyo dice más de ti de lo que parece?');
add('global_icebreakers_024', 'multiple_choice', 'icebreakers', 'would-you-rather', 2, '¿Qué preferirías para una segunda cita?', ['Repetir el mismo lugar', 'Probar algo distinto', 'Dejar que decida el otro', 'Improvisar sobre la marcha']);
add('global_icebreakers_025', 'hybrid', 'icebreakers', 'quick-picks', 1, '¿Qué tipo de pregunta te hace bajar la guardia más rápido?', ['Una curiosa', 'Una divertida', 'Una honesta', 'Otra']);
add('global_icebreakers_026', 'free_text', 'icebreakers', 'first-impressions', 2, '¿Qué primera señal te convence de que vale la pena seguir conociendo a alguien?');

// romantic (+6)
add('global_romantic_021', 'multiple_choice', 'romantic', 'sweet-moments', 1, '¿Qué pequeño detalle diario te hace sentir acompañado?', ['Un buenos días', 'Un abrazo sorpresa', 'Una nota corta', 'Una llamada sin motivo']);
add('global_romantic_022', 'hybrid', 'romantic', 'memories', 2, '¿Qué tipo de recuerdo te gustaría crear pronto con tu pareja?', ['Una escapada corta', 'Una tradición nueva', 'Un proyecto compartido', 'Otro']);
add('global_romantic_023', 'free_text', 'romantic', 'future-together', 3, '¿Qué te gustaría que nunca cambiara en una relación con el paso de los años?');
add('global_romantic_024', 'multiple_choice', 'romantic', 'love-language', 2, '¿Qué gesto te hace sentir más querido sin necesidad de palabras?', ['Un abrazo largo', 'Una mirada atenta', 'Un detalle inesperado', 'Tiempo sin distracciones']);
add('global_romantic_025', 'hybrid', 'romantic', 'sweet-moments', 2, '¿Qué momento cotidiano se vuelve especial cuando lo compartes con alguien?', ['Cocinar', 'Caminar', 'Ver una serie', 'Otro']);
add('global_romantic_026', 'free_text', 'romantic', 'memories', 2, '¿Qué recuerdo pequeño te sorprende que tu pareja aún recuerde?');

// sexy-questions (+6)
add('global_sexy_questions_021', 'multiple_choice', 'sexy-questions', 'light', 2, '¿Qué gesto sutil te hace pensar que hay tensión con alguien?', ['Una mirada que se sostiene', 'Un roce "casual"', 'Un mensaje con doble sentido', 'Un silencio cómplice']);
add('global_sexy_questions_022', 'hybrid', 'sexy-questions', 'flirty', 3, '¿Qué frase coqueta te desarma más si te la dicen en el momento correcto?', ['Un cumplido directo', 'Una insinuación sutil', 'Una broma atrevida', 'Otra']);
add('global_sexy_questions_023', 'free_text', 'sexy-questions', 'spicy', 4, '¿Qué detalle de ambiente convierte una noche normal en una intensa para ti?');
add('global_sexy_questions_024', 'multiple_choice', 'sexy-questions', 'savage', 5, '¿Qué te resulta más excitante en una dinámica de mucha confianza?', ['Ceder el control', 'Tomar el control', 'Alternar roles', 'Negociarlo todo antes']);
add('global_sexy_questions_025', 'hybrid', 'sexy-questions', 'light', 2, '¿Qué te gusta más de un coqueteo que recién empieza?', ['La incertidumbre', 'Las señales sutiles', 'Los mensajes con intención', 'Otra']);
add('global_sexy_questions_026', 'free_text', 'sexy-questions', 'flirty', 3, '¿Qué tipo de invitación atrevida te cuesta menos aceptar si confías en la persona?');

// deep-talk (+6)
add('global_deep_talk_021', 'multiple_choice', 'deep-talk', 'values', 3, '¿Qué valor sientes que define cómo tratas a las personas que amas?', ['Respeto', 'Honestidad', 'Paciencia', 'Compromiso']);
add('global_deep_talk_022', 'hybrid', 'deep-talk', 'fears', 4, '¿Qué miedo silencioso cargas incluso en una relación estable?', ['A no ser suficiente', 'A repetir errores pasados', 'A perder independencia', 'Otro']);
add('global_deep_talk_023', 'free_text', 'deep-talk', 'dreams', 3, '¿Qué sueño personal sientes que aún no le has contado a nadie con detalle?');
add('global_deep_talk_024', 'multiple_choice', 'deep-talk', 'identity', 4, '¿Qué parte tuya sientes que solo aparece con la persona correcta?', ['Mi ternura', 'Mi humor más raro', 'Mi lado inseguro', 'Mi lado más libre']);
add('global_deep_talk_025', 'hybrid', 'deep-talk', 'values', 3, '¿Qué principio tuyo esperarías que tu pareja respete sin cuestionarlo?', ['Mi tiempo a solas', 'Mi forma de pensar', 'Mi manera de querer', 'Otro']);
add('global_deep_talk_026', 'free_text', 'deep-talk', 'fears', 4, '¿Qué temor tuyo cambia por completo cuando te sientes en verdad acompañado?');

// relationship (+6)
add('global_relationship_021', 'multiple_choice', 'relationship', 'communication', 3, '¿Qué te ayuda a hablar con más calma cuando algo te molesta?', ['Tomarme un momento', 'Escribirlo antes', 'Hablarlo de inmediato', 'Buscar el momento correcto']);
add('global_relationship_022', 'hybrid', 'relationship', 'trust', 4, '¿Qué acción pequeña reconstruye más confianza después de un tropiezo?', ['Cumplir lo prometido', 'Ser transparente sin que lo pidan', 'Dar tiempo sin presionar', 'Otra']);
add('global_relationship_023', 'free_text', 'relationship', 'boundaries', 3, '¿Qué límite tuyo cambió con el tiempo al conocerte mejor a ti mismo?');
add('global_relationship_024', 'multiple_choice', 'relationship', 'conflict', 4, '¿Qué prefieres hacer justo después de una discusión fuerte?', ['Buscar contacto físico', 'Hablarlo hasta cerrarlo', 'Tomar distancia breve', 'Escribir cómo me siento']);
add('global_relationship_025', 'hybrid', 'relationship', 'communication', 3, '¿Qué tipo de silencio te incomoda más en una conversación difícil?', ['El que evade', 'El que castiga', 'El que piensa', 'Otro']);
add('global_relationship_026', 'free_text', 'relationship', 'trust', 4, '¿Qué gesto constante te hace sentir que puedes bajar todas tus defensas?');

// fun-challenges (+6)
add('global_fun_challenges_021', 'multiple_choice', 'fun-challenges', 'dares', 2, '¿Qué reto tonto aceptarías sin pensarlo si te lo pide tu pareja?', ['Cantar algo random', 'Bailar en público', 'Imitar una escena', 'Contar un secreto chico']);
add('global_fun_challenges_022', 'hybrid', 'fun-challenges', 'missions', 3, '¿Qué misión secreta te gustaría cumplir juntos en una salida?', ['Hablar con tres desconocidos', 'Probar algo prohibido leve', 'Dejar una nota escondida', 'Otra']);
add('global_fun_challenges_023', 'free_text', 'fun-challenges', 'roleplay', 3, '¿Qué personaje improvisado te gustaría interpretar solo por diversión?');
add('global_fun_challenges_024', 'multiple_choice', 'fun-challenges', 'chaos', 3, '¿Qué tanto caos aceptarías si la anécdota vale la pena?', ['Poco', 'Moderado', 'Bastante', 'Todo el que sea']);
add('global_fun_challenges_025', 'hybrid', 'fun-challenges', 'dares', 2, '¿Qué penitencia divertida preferirías si pierdes un juego?', ['Un baile ridículo', 'Una confesión chistosa', 'Un favor pequeño', 'Otra']);
add('global_fun_challenges_026', 'free_text', 'fun-challenges', 'missions', 3, '¿Qué misión conjunta los haría sentir más cómplices de inmediato?');

// preferences (+6)
add('global_preferences_021', 'multiple_choice', 'preferences', 'dates', 1, '¿Qué tipo de cita disfrutas más entre semana?', ['Café rápido', 'Caminata corta', 'Cena sencilla', 'Plan en casa']);
add('global_preferences_022', 'hybrid', 'preferences', 'food', 1, '¿Qué comida no falla nunca para ponerte de buen humor?', ['Algo casero', 'Comida callejera', 'Postre favorito', 'Otra']);
add('global_preferences_023', 'free_text', 'preferences', 'lifestyle', 2, '¿Qué costumbre diaria te gustaría compartir más seguido con tu pareja?');
add('global_preferences_024', 'multiple_choice', 'preferences', 'gifts', 2, '¿Qué tipo de regalo prefieres recibir en una fecha especial?', ['Algo hecho a mano', 'Una experiencia', 'Algo práctico', 'Una sorpresa total']);
add('global_preferences_025', 'hybrid', 'preferences', 'dates', 2, '¿Qué plan de cita repetirías cada mes sin cansarte?', ['Uno tranquilo', 'Uno activo', 'Uno creativo', 'Otro']);
add('global_preferences_026', 'free_text', 'preferences', 'food', 2, '¿Qué antojo compartido los describe mejor como pareja?');

// scenarios (+6)
add('global_scenarios_021', 'multiple_choice', 'scenarios', 'dream-date', 2, '¿Qué escenario haría perfecta una cita sorpresa?', ['Un lugar con vista', 'Un plan hecho a tu medida', 'Algo espontáneo', 'Buena música y buena charla']);
add('global_scenarios_022', 'hybrid', 'scenarios', 'weekend-plan', 1, '¿Qué domingo ideal eligen sin pensarlo dos veces?', ['Dormir hasta tarde', 'Desayuno largo', 'Salida corta', 'Maratón de series']);
add('global_scenarios_023', 'free_text', 'scenarios', 'vacation-mode', 2, '¿Qué tipo de viaje los describe mejor como pareja?');
add('global_scenarios_024', 'multiple_choice', 'scenarios', 'home-vs-out', 1, '¿Qué prefieren un viernes cualquiera?', ['Quedarse en casa', 'Salir a comer', 'Ver amigos', 'Plan improvisado']);
add('global_scenarios_025', 'hybrid', 'scenarios', 'dream-date', 2, '¿Qué detalle no puede faltar en una cita para reconectar?', ['Tiempo sin apuros', 'Un lugar nuevo', 'Buena comida', 'Otro']);
add('global_scenarios_026', 'free_text', 'scenarios', 'weekend-plan', 2, '¿Qué actividad de fin de semana los deja más conectados como pareja?');

// hot-takes (+6)
add('global_hot_takes_021', 'multiple_choice', 'hot-takes', 'opinions', 3, '¿Qué te hace confiar más en la opinión de alguien?', ['Que sea coherente', 'Que escuche antes de hablar', 'Que admita cuando se equivoca', 'Que no imponga su punto']);
add('global_hot_takes_022', 'hybrid', 'hot-takes', 'debates', 3, '¿Qué tema disfrutas debatir sin que se rompa el buen ambiente?', ['Gustos personales', 'Decisiones de vida', 'Opiniones sociales', 'Otro']);
add('global_hot_takes_023', 'free_text', 'hot-takes', 'controversial', 4, '¿Qué opinión tuya que muchos discuten sigues sosteniendo con seguridad?');
add('global_hot_takes_024', 'multiple_choice', 'hot-takes', 'red-flags', 4, '¿Qué actitud te haría dudar rápido de alguien nuevo?', ['Que minimice tus límites', 'Que hable mal de sus ex sin filtro', 'Que sea inconsistente', 'Que evite la responsabilidad']);
add('global_hot_takes_025', 'hybrid', 'hot-takes', 'opinions', 3, '¿Qué postura ajena te cuesta más aceptar aunque la entiendas?', ['Una muy rígida', 'Una muy pasiva', 'Una contradictoria', 'Otra']);
add('global_hot_takes_026', 'free_text', 'hot-takes', 'debates', 4, '¿Qué desacuerdo con tu pareja terminó enseñándote algo importante?');

// fantasy (+6)
add('global_fantasy_021', 'multiple_choice', 'fantasy', 'secret-wishes', 3, '¿Qué deseo guardado te gustaría animarte a compartir pronto?', ['Uno romántico', 'Uno atrevido', 'Uno de aventura', 'Uno muy personal']);
add('global_fantasy_022', 'hybrid', 'fantasy', 'alternate-universe', 2, '¿Qué versión alterna de tu vida te daría curiosidad vivir un día?', ['Más arriesgada', 'Más tranquila', 'Más libre', 'Otra']);
add('global_fantasy_023', 'free_text', 'fantasy', 'power-dynamics', 4, '¿Qué te atrae de imaginar una dinámica donde alguien más decide por ti?');
add('global_fantasy_024', 'multiple_choice', 'fantasy', 'what-if', 3, '¿Qué "y si..." te genera más curiosidad hoy?', ['Y si me arriesgo más', 'Y si hablo sin filtro', 'Y si cambio de rutina', 'Otro']);
add('global_fantasy_025', 'hybrid', 'fantasy', 'secret-wishes', 3, '¿Qué fantasía sencilla te encantaría cumplir sin mucha planeación?', ['Una escapada', 'Una noche distinta', 'Un gesto atrevido', 'Otra']);
add('global_fantasy_026', 'free_text', 'fantasy', 'alternate-universe', 3, '¿Qué historia distinta te gustaría imaginar viviendo junto a tu pareja?');

if (rows.length !== 60) {
  throw new Error(`Se esperaban 60 filas y se generaron ${rows.length}.`);
}

const jsonPath = path.join(outDir, 'questions_60_nuevas.json');
fs.writeFileSync(jsonPath, `${JSON.stringify(rows, null, 2)}\n`, 'utf8');

const worksheet = XLSX.utils.json_to_sheet(rows);
const workbook = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(workbook, worksheet, 'Preguntas');
const xlsxBuffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
fs.writeFileSync(path.join(outDir, 'questions_60_nuevas.xlsx'), xlsxBuffer);

console.log(`Generadas ${rows.length} preguntas.`);
console.log(jsonPath);
