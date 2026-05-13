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

// icebreakers
add('global_icebreakers_001', 'multiple_choice', 'icebreakers', 'quick-picks', 1, '¿Qué detalle te hace entrar en confianza más rápido con alguien?', ['Que me haga reír', 'Que haga preguntas', 'Que hable con calma', 'Que sea espontáneo']);
add('global_icebreakers_002', 'hybrid', 'icebreakers', 'quick-picks', 1, 'Si tuvieras que romper el hielo en una cita, ¿con qué empezarías?', ['Una broma', 'Una anécdota', 'Una pregunta directa', 'Otra cosa']);
add('global_icebreakers_003', 'free_text', 'icebreakers', 'quick-picks', 1, '¿Qué tipo de primera conversación te engancha de verdad?');
add('global_icebreakers_004', 'multiple_choice', 'icebreakers', 'quick-picks', 1, '¿Qué plan corto te ayuda más a soltarte al inicio?', ['Caminar', 'Tomar café', 'Jugar algo', 'Comer algo rico']);
add('global_icebreakers_005', 'hybrid', 'icebreakers', 'quick-picks', 1, '¿Qué energía te atrae más al conocer a alguien?', ['Segura', 'Curiosa', 'Relajada', 'Otra']);

add('global_icebreakers_006', 'multiple_choice', 'icebreakers', 'first-impressions', 1, '¿Qué notas primero cuando alguien te interesa?', ['La sonrisa', 'La voz', 'La mirada', 'La actitud']);
add('global_icebreakers_007', 'hybrid', 'icebreakers', 'first-impressions', 1, '¿Qué primera impresión te deja con ganas de seguir hablando?', ['Que sea atento', 'Que sea gracioso', 'Que sea auténtico', 'Otra']);
add('global_icebreakers_008', 'free_text', 'icebreakers', 'first-impressions', 2, '¿Qué rasgo inicial te hace pensar “quiero conocer más a esta persona”?');
add('global_icebreakers_009', 'multiple_choice', 'icebreakers', 'first-impressions', 1, '¿Qué te genera más confianza al principio?', ['Que escuche bien', 'Que no presione', 'Que sea claro', 'Que tenga buen humor']);
add('global_icebreakers_010', 'hybrid', 'icebreakers', 'first-impressions', 2, '¿Qué estilo personal te llama más la atención de entrada?', ['Sencillo', 'Muy cuidado', 'Original', 'Otro']);

add('global_icebreakers_011', 'multiple_choice', 'icebreakers', 'daily-habits', 1, '¿Qué hábito diario te dice mucho sobre una persona?', ['Cómo saluda', 'Cómo organiza su día', 'Cómo responde mensajes', 'Cómo come']);
add('global_icebreakers_012', 'hybrid', 'icebreakers', 'daily-habits', 1, '¿Qué rutina cotidiana te parece más atractiva en alguien?', ['Que se mueva temprano', 'Que cuide su espacio', 'Que tenga tiempo para hablar', 'Otra']);
add('global_icebreakers_013', 'free_text', 'icebreakers', 'daily-habits', 2, '¿Qué costumbre simple te hace sentir más compatible con alguien?');
add('global_icebreakers_014', 'multiple_choice', 'icebreakers', 'daily-habits', 2, '¿Qué momento del día saca tu mejor versión para conectar?', ['La mañana', 'La tarde', 'La noche', 'La madrugada']);
add('global_icebreakers_015', 'hybrid', 'icebreakers', 'daily-habits', 2, '¿Qué pequeña costumbre tuya te gustaría que la otra persona entendiera rápido?', ['Mi necesidad de silencio', 'Mi forma de bromear', 'Mi ritmo para responder', 'Otra']);

add('global_icebreakers_016', 'multiple_choice', 'icebreakers', 'would-you-rather', 2, '¿Qué elegirías para conocer mejor a alguien?', ['Una charla larga', 'Un viaje corto', 'Un reto en equipo', 'Una cena tranquila']);
add('global_icebreakers_017', 'hybrid', 'icebreakers', 'would-you-rather', 2, 'Si tuvieras que elegir una primera cita imperfecta pero memorable, ¿cuál sería?', ['Una con lluvia', 'Una improvisada', 'Una con nervios', 'Otra']);
add('global_icebreakers_018', 'free_text', 'icebreakers', 'would-you-rather', 2, '¿Qué prefieres sacrificar al empezar a conocer a alguien: comodidad, tiempo o control?');
add('global_icebreakers_019', 'multiple_choice', 'icebreakers', 'would-you-rather', 2, '¿Qué te ayuda más a conectar de verdad?', ['Reír juntos', 'Hablar de algo importante', 'Compartir una actividad', 'Quedarse en silencio sin incomodidad']);
add('global_icebreakers_020', 'hybrid', 'icebreakers', 'would-you-rather', 2, '¿Qué prefieres descubrir primero de alguien?', ['Cómo quiere', 'Cómo pelea', 'Cómo sueña', 'Otra cosa']);

// romantic
add('global_romantic_001', 'multiple_choice', 'romantic', 'sweet-moments', 1, '¿Qué gesto romántico te derrite más en un día normal?', ['Un mensaje cariñoso', 'Un abrazo largo', 'Un detalle inesperado', 'Tiempo sin pantallas']);
add('global_romantic_002', 'hybrid', 'romantic', 'sweet-moments', 1, '¿Qué momento simple te hace sentir más querido?', ['Despertar juntos', 'Caminar de la mano', 'Reírse en privado', 'Otro']);
add('global_romantic_003', 'free_text', 'romantic', 'sweet-moments', 2, '¿Qué tipo de ternura te llega más cuando viene de alguien que amas?');
add('global_romantic_004', 'multiple_choice', 'romantic', 'sweet-moments', 1, '¿Qué plan pequeño te parece más romántico?', ['Cocinar juntos', 'Ver el atardecer', 'Bailar en casa', 'Escuchar música abrazados']);
add('global_romantic_005', 'hybrid', 'romantic', 'sweet-moments', 2, '¿Qué detalle te hace sentir más especial sin gastar mucho?', ['Una nota escrita', 'Que me escuchen de verdad', 'Un plan pensado para mí', 'Otro']);

add('global_romantic_006', 'multiple_choice', 'romantic', 'memories', 2, '¿Qué recuerdo compartido valoras más?', ['El más espontáneo', 'El más tierno', 'El más divertido', 'El más difícil que superaron']);
add('global_romantic_007', 'hybrid', 'romantic', 'memories', 2, '¿Qué tipo de recuerdo te gustaría revivir con tu pareja?', ['Una salida simple', 'Una conversación profunda', 'Un viaje corto', 'Otro']);
add('global_romantic_008', 'free_text', 'romantic', 'memories', 2, '¿Qué clase de recuerdo termina volviéndose importante para ti con el tiempo?');
add('global_romantic_009', 'multiple_choice', 'romantic', 'memories', 2, '¿Qué hace que un momento se vuelva inolvidable para ti?', ['Cómo me sentí', 'Lo inesperado', 'Con quién estaba', 'Lo que aprendí']);
add('global_romantic_010', 'hybrid', 'romantic', 'memories', 3, '¿Qué te emociona más guardar de una historia de amor?', ['Fotos', 'Frases', 'Rutinas compartidas', 'Otra cosa']);

add('global_romantic_011', 'multiple_choice', 'romantic', 'future-together', 3, '¿Qué idea de futuro en pareja te ilusiona más?', ['Construir un hogar', 'Viajar mucho', 'Crecer profesionalmente juntos', 'Tener tradiciones propias']);
add('global_romantic_012', 'hybrid', 'romantic', 'future-together', 3, '¿Qué sueño te gustaría compartir más adelante?', ['Un proyecto en común', 'Mudarse a otro lugar', 'Una vida más tranquila', 'Otro']);
add('global_romantic_013', 'free_text', 'romantic', 'future-together', 3, '¿Qué señal te hace sentir que una relación sí tiene futuro?');
add('global_romantic_014', 'multiple_choice', 'romantic', 'future-together', 3, '¿Qué prefieres construir primero en una relación seria?', ['Confianza total', 'Estabilidad', 'Complicidad diaria', 'Metas compartidas']);
add('global_romantic_015', 'hybrid', 'romantic', 'future-together', 4, '¿Qué cambio importante te animaría más si fuera con la persona correcta?', ['Mudanza', 'Nuevo ritmo de vida', 'Proyecto arriesgado', 'Otro']);

add('global_romantic_016', 'multiple_choice', 'romantic', 'love-language', 2, '¿Cómo te sientes más amado?', ['Con palabras', 'Con tiempo de calidad', 'Con actos de cuidado', 'Con contacto físico']);
add('global_romantic_017', 'hybrid', 'romantic', 'love-language', 2, '¿Qué forma tuya de demostrar cariño sale más natural?', ['Estar presente', 'Dar detalles', 'Decir lo que siento', 'Otra']);
add('global_romantic_018', 'free_text', 'romantic', 'love-language', 3, '¿Qué demostración de amor te cuesta pedir, aunque la necesites?');
add('global_romantic_019', 'multiple_choice', 'romantic', 'love-language', 2, '¿Qué te hace sentir más acompañado cuando estás mal?', ['Que me abracen', 'Que me escuchen', 'Que me resuelvan algo', 'Que me den espacio y vuelvan']);
add('global_romantic_020', 'hybrid', 'romantic', 'love-language', 3, '¿Qué gesto te convence más de que alguien sí te está eligiendo?', ['Constancia', 'Cuidado en los detalles', 'Prioridad real', 'Otro']);

// sexy-questions
add('global_sexy_questions_001', 'multiple_choice', 'sexy-questions', 'light', 2, '¿Qué tipo de coqueteo te enciende más al comienzo?', ['Miradas largas', 'Mensajes juguetones', 'Roce casual', 'Halagos al oído']);
add('global_sexy_questions_002', 'hybrid', 'sexy-questions', 'light', 2, '¿Qué ambiente te pone más en mood sin ir demasiado lejos?', ['Luz baja', 'Música lenta', 'Risas y tensión', 'Otro']);
add('global_sexy_questions_003', 'free_text', 'sexy-questions', 'light', 2, '¿Qué detalle sutil te despierta más química con alguien?');
add('global_sexy_questions_004', 'multiple_choice', 'sexy-questions', 'light', 2, '¿Qué te gusta más recibir cuando hay tensión entre ustedes?', ['Una mirada segura', 'Una frase atrevida', 'Una cercanía lenta', 'Una invitación clara']);
add('global_sexy_questions_005', 'hybrid', 'sexy-questions', 'light', 3, '¿Qué juego previo al beso te gusta más?', ['Mirarse sin hablar', 'Bromear cerca', 'Rozarse despacio', 'Otro']);

add('global_sexy_questions_006', 'multiple_choice', 'sexy-questions', 'flirty', 3, '¿Qué estilo de provocación te atrae más?', ['Elegante', 'Traviesa', 'Directa', 'Misteriosa']);
add('global_sexy_questions_007', 'hybrid', 'sexy-questions', 'flirty', 3, 'Si quisieras subir la tensión en una cita, ¿qué harías?', ['Acercarme más', 'Susurrar algo', 'Sostener la mirada', 'Otra cosa']);
add('global_sexy_questions_008', 'free_text', 'sexy-questions', 'flirty', 3, '¿Qué tipo de iniciativa te parece más irresistible cuando hay química?');
add('global_sexy_questions_009', 'multiple_choice', 'sexy-questions', 'flirty', 3, '¿Qué prefieres en un momento coqueto?', ['Jugar y reír', 'Tensión lenta', 'Atrevimiento verbal', 'Contacto decidido']);
add('global_sexy_questions_010', 'hybrid', 'sexy-questions', 'flirty', 3, '¿Qué te prende más en un mensaje sugerente?', ['La insinuación', 'La seguridad', 'El humor', 'Otro']);

add('global_sexy_questions_011', 'multiple_choice', 'sexy-questions', 'spicy', 4, '¿Qué te parece más excitante en una noche especial?', ['Sentir deseo mutuo', 'Que haya sorpresa', 'Tomarse tiempo', 'Salir de la rutina']);
add('global_sexy_questions_012', 'hybrid', 'sexy-questions', 'spicy', 4, '¿Qué te gustaría que marcara más una noche intensa?', ['La conexión', 'El atrevimiento', 'La tensión previa', 'Otra cosa']);
add('global_sexy_questions_013', 'free_text', 'sexy-questions', 'spicy', 4, '¿Qué límite personal te gusta conversar antes de dejarte llevar más?');
add('global_sexy_questions_014', 'multiple_choice', 'sexy-questions', 'spicy', 4, '¿Qué prefieres cuando ya hay mucha confianza?', ['Más iniciativa', 'Más juego', 'Más palabras', 'Más improvisación']);
add('global_sexy_questions_015', 'hybrid', 'sexy-questions', 'spicy', 4, '¿Qué ingrediente te parece clave para que algo se sienta realmente intenso?', ['Confianza', 'Anticipación', 'Seguridad', 'Otro']);

add('global_sexy_questions_016', 'multiple_choice', 'sexy-questions', 'savage', 5, '¿Qué te atrae más explorar si la química es altísima?', ['Roles claros', 'Más riesgo consensuado', 'Juegos mentales', 'Cambio total de ritmo']);
add('global_sexy_questions_017', 'hybrid', 'sexy-questions', 'savage', 5, '¿Qué actitud te provoca más cuando quieres algo muy intenso?', ['Dominio', 'Entrega', 'Desafío', 'Otra']);
add('global_sexy_questions_018', 'free_text', 'sexy-questions', 'savage', 5, '¿Qué fantasía de poder o control te intriga más, sin entrar en detalles explícitos?');
add('global_sexy_questions_019', 'multiple_choice', 'sexy-questions', 'savage', 5, '¿Qué te resulta más seductor en una dinámica extrema pero consensuada?', ['Claridad de límites', 'Confianza total', 'La tensión psicológica', 'La sorpresa medida']);
add('global_sexy_questions_020', 'hybrid', 'sexy-questions', 'savage', 5, '¿Qué te haría decir “sí, quiero probar eso” en un plan muy atrevido?', ['Sentirme seguro', 'Tener mucha confianza', 'Que lo propongan bien', 'Otra cosa']);

// deep-talk
add('global_deep_talk_001', 'multiple_choice', 'deep-talk', 'values', 3, '¿Qué valor pesa más en tus decisiones importantes?', ['Lealtad', 'Libertad', 'Paz mental', 'Crecimiento']);
add('global_deep_talk_002', 'hybrid', 'deep-talk', 'values', 3, '¿Qué te cuesta más negociar en una relación?', ['Mis principios', 'Mi tiempo', 'Mi forma de vivir', 'Otra cosa']);
add('global_deep_talk_003', 'free_text', 'deep-talk', 'values', 3, '¿Qué principio tuyo casi nunca estás dispuesto a traicionar?');
add('global_deep_talk_004', 'multiple_choice', 'deep-talk', 'values', 3, '¿Qué admiras más en alguien cercano?', ['Congruencia', 'Generosidad', 'Valentía', 'Humildad']);
add('global_deep_talk_005', 'hybrid', 'deep-talk', 'values', 4, '¿Qué prefieres proteger primero cuando todo se complica?', ['Tu paz', 'Tu vínculo', 'Tu dignidad', 'Otra prioridad']);

add('global_deep_talk_006', 'multiple_choice', 'deep-talk', 'fears', 4, '¿Qué miedo te afecta más en una relación?', ['No ser entendido', 'Perderme a mí mismo', 'Que se enfríe el vínculo', 'Salir lastimado']);
add('global_deep_talk_007', 'hybrid', 'deep-talk', 'fears', 4, 'Cuando dudas de algo importante, ¿qué te pesa más?', ['Equivocarme', 'Arrepentirme tarde', 'Hacer daño', 'Otra cosa']);
add('global_deep_talk_008', 'free_text', 'deep-talk', 'fears', 4, '¿Qué temor tuyo aparece incluso cuando todo parece ir bien?');
add('global_deep_talk_009', 'multiple_choice', 'deep-talk', 'fears', 4, '¿Qué te cuesta más mostrar?', ['Tus inseguridades', 'Tu dependencia emocional', 'Tu enojo real', 'Tu necesidad de afecto']);
add('global_deep_talk_010', 'hybrid', 'deep-talk', 'fears', 5, '¿Qué te pondría más vulnerable frente a alguien que amas?', ['Pedir ayuda', 'Admitir miedo', 'Decir que necesito más', 'Otra situación']);

add('global_deep_talk_011', 'multiple_choice', 'deep-talk', 'dreams', 3, '¿Qué sueño personal te mueve más hoy?', ['Tener estabilidad', 'Vivir algo grande', 'Sentirme libre', 'Dejar huella']);
add('global_deep_talk_012', 'hybrid', 'deep-talk', 'dreams', 3, '¿Qué te gustaría compartir con alguien en tu mejor futuro?', ['Un proyecto', 'Una calma bonita', 'Aventuras', 'Otra cosa']);
add('global_deep_talk_013', 'free_text', 'deep-talk', 'dreams', 4, '¿Qué deseo de vida te ilusiona tanto que hablar de eso ya te cambia el ánimo?');
add('global_deep_talk_014', 'multiple_choice', 'deep-talk', 'dreams', 3, '¿Qué prefieres sentir al cumplir un gran sueño?', ['Paz', 'Orgullo', 'Expansión', 'Compañía']);
add('global_deep_talk_015', 'hybrid', 'deep-talk', 'dreams', 4, '¿Qué estarías más dispuesto a sacrificar por una meta importante?', ['Comodidad', 'Tiempo libre', 'Certeza', 'Otra cosa']);

add('global_deep_talk_016', 'multiple_choice', 'deep-talk', 'identity', 4, '¿Qué parte de ti sientes más esencial?', ['Tu sensibilidad', 'Tu ambición', 'Tu sentido del humor', 'Tu independencia']);
add('global_deep_talk_017', 'hybrid', 'deep-talk', 'identity', 4, '¿Qué versión de ti te gusta más mostrar en confianza?', ['La más tierna', 'La más intensa', 'La más reflexiva', 'Otra']);
add('global_deep_talk_018', 'free_text', 'deep-talk', 'identity', 5, '¿Qué aspecto tuyo quisieras que alguien entendiera sin que tengas que explicarlo mucho?');
add('global_deep_talk_019', 'multiple_choice', 'deep-talk', 'identity', 4, '¿Qué te duele más que juzguen mal de ti?', ['Tus intenciones', 'Tus decisiones', 'Tu forma de querer', 'Tu carácter']);
add('global_deep_talk_020', 'hybrid', 'deep-talk', 'identity', 5, '¿Qué faceta tuya aparece solo cuando te sientes completamente seguro?', ['La más vulnerable', 'La más juguetona', 'La más apasionada', 'Otra']);

// relationship
add('global_relationship_001', 'multiple_choice', 'relationship', 'communication', 3, '¿Qué necesitas más en una conversación difícil?', ['Claridad', 'Calma', 'Empatía', 'Honestidad sin adornos']);
add('global_relationship_002', 'hybrid', 'relationship', 'communication', 3, '¿Qué estilo de hablar te hace sentir más cuidado?', ['Directo pero suave', 'Muy paciente', 'Profundo', 'Otro']);
add('global_relationship_003', 'free_text', 'relationship', 'communication', 3, '¿Qué forma de hablar contigo suele sacar tu mejor versión en pareja?');
add('global_relationship_004', 'multiple_choice', 'relationship', 'communication', 2, '¿Qué te molesta más al comunicarte con alguien cercano?', ['Que evada', 'Que interrumpa', 'Que suponga', 'Que responda frío']);
add('global_relationship_005', 'hybrid', 'relationship', 'communication', 3, '¿Cuándo prefieres hablar algo importante?', ['En el momento', 'Después de calmarme', 'Cara a cara', 'De otra forma']);

add('global_relationship_006', 'multiple_choice', 'relationship', 'trust', 4, '¿Qué construye más confianza en ti?', ['Constancia', 'Transparencia', 'Cumplir promesas', 'Sentirme elegido']);
add('global_relationship_007', 'hybrid', 'relationship', 'trust', 4, '¿Qué te cuesta más perdonar si se rompe la confianza?', ['Una mentira', 'Una omisión', 'Una incoherencia repetida', 'Otra cosa']);
add('global_relationship_008', 'free_text', 'relationship', 'trust', 4, '¿Qué necesita hacer alguien para que realmente bajes la guardia?');
add('global_relationship_009', 'multiple_choice', 'relationship', 'trust', 4, '¿Qué señal te hace pensar “aquí sí estoy seguro”?', ['Me cuentan la verdad incómoda', 'Me incluyen en lo importante', 'No juegan conmigo', 'Hay estabilidad emocional']);
add('global_relationship_010', 'hybrid', 'relationship', 'trust', 5, '¿Qué te haría volver a confiar después de una decepción?', ['Tiempo', 'Hechos claros', 'Conversaciones profundas', 'Otra cosa']);

add('global_relationship_011', 'multiple_choice', 'relationship', 'boundaries', 3, '¿Qué límite cuidas más en una relación?', ['Mi espacio', 'Mi tiempo', 'Mi privacidad', 'Mi tranquilidad']);
add('global_relationship_012', 'hybrid', 'relationship', 'boundaries', 3, '¿Qué prefieres marcar desde temprano?', ['Cómo peleo', 'Qué necesito a solas', 'Qué no tolero', 'Otra cosa']);
add('global_relationship_013', 'free_text', 'relationship', 'boundaries', 4, '¿Qué límite tuyo es difícil de explicar pero importante respetar?');
add('global_relationship_014', 'multiple_choice', 'relationship', 'boundaries', 3, '¿Qué invasión te incomoda más?', ['Que insistan demasiado', 'Que revisen cosas privadas', 'Que decidan por mí', 'Que minimicen mi no']);
add('global_relationship_015', 'hybrid', 'relationship', 'boundaries', 4, '¿Qué te hace sentir que un límite sí fue entendido?', ['No lo discuten', 'Lo respetan con constancia', 'Preguntan antes', 'Otra señal']);

add('global_relationship_016', 'multiple_choice', 'relationship', 'conflict', 4, '¿Qué buscas primero cuando hay un conflicto?', ['Resolver', 'Sentirme entendido', 'Bajar la tensión', 'Saber la verdad']);
add('global_relationship_017', 'hybrid', 'relationship', 'conflict', 4, '¿Qué te ayuda más a volver a conectar después de pelear?', ['Una disculpa clara', 'Tiempo para procesar', 'Un gesto de cariño', 'Otra cosa']);
add('global_relationship_018', 'free_text', 'relationship', 'conflict', 4, '¿Qué error de discusión te prometes no repetir cuando quieres cuidar una relación?');
add('global_relationship_019', 'multiple_choice', 'relationship', 'conflict', 5, '¿Qué te cuesta más en una pelea real?', ['No defenderme de inmediato', 'No cerrar el corazón', 'No decir algo hiriente', 'Aceptar mi parte']);
add('global_relationship_020', 'hybrid', 'relationship', 'conflict', 5, '¿Qué vales más en medio del conflicto: tener razón o proteger el vínculo?', ['Tener razón', 'Proteger el vínculo', 'Depende del tema', 'Otra postura']);

// fun-challenges
add('global_fun_challenges_001', 'multiple_choice', 'fun-challenges', 'dares', 2, 'Si hubiera un reto ligero entre ustedes, ¿cuál te divertiría más?', ['Bailar sin música', 'Decir algo vergonzoso', 'Imitar al otro', 'Improvisar una escena']);
add('global_fun_challenges_002', 'hybrid', 'fun-challenges', 'dares', 2, '¿Qué tipo de reto aceptas más fácil?', ['El ridículo divertido', 'El creativo', 'El de confianza', 'Otro']);
add('global_fun_challenges_003', 'free_text', 'fun-challenges', 'dares', 2, '¿Qué clase de desafío te saca risas sin hacerte sentir expuesto de más?');
add('global_fun_challenges_004', 'multiple_choice', 'fun-challenges', 'dares', 2, '¿Qué prefieres poner en juego en un reto?', ['Tu orgullo', 'Tu creatividad', 'Tu valentía', 'Tu sentido del humor']);
add('global_fun_challenges_005', 'hybrid', 'fun-challenges', 'dares', 3, 'Si pierdes una apuesta juguetona, ¿qué penitencia te parece mejor?', ['Hacer algo tierno', 'Hacer algo atrevido', 'Cumplir un favor', 'Otra']);

add('global_fun_challenges_006', 'multiple_choice', 'fun-challenges', 'missions', 2, '¿Qué misión en pareja te entusiasma más?', ['Completar algo juntos', 'Sorprender al otro', 'Improvisar un plan', 'Competir sanamente']);
add('global_fun_challenges_007', 'hybrid', 'fun-challenges', 'missions', 2, '¿Qué misión haría más memorable una salida común?', ['Hablar con desconocidos', 'Probar algo nuevo', 'Seguir una consigna secreta', 'Otra']);
add('global_fun_challenges_008', 'free_text', 'fun-challenges', 'missions', 3, '¿Qué tipo de misión te haría sentir más cómplice con tu pareja?');
add('global_fun_challenges_009', 'multiple_choice', 'fun-challenges', 'missions', 3, '¿Qué te motiva más en un juego en equipo?', ['Ganar', 'Reírnos', 'Descubrir algo del otro', 'La emoción del reto']);
add('global_fun_challenges_010', 'hybrid', 'fun-challenges', 'missions', 3, '¿Qué prefieres en una misión sorpresa?', ['Dificultad', 'Creatividad', 'Locura controlada', 'Otra cosa']);

add('global_fun_challenges_011', 'multiple_choice', 'fun-challenges', 'roleplay', 3, '¿Qué tipo de personaje te divertiría más interpretar?', ['Alguien seguro', 'Alguien misterioso', 'Alguien absurdo', 'Alguien encantador']);
add('global_fun_challenges_012', 'hybrid', 'fun-challenges', 'roleplay', 3, '¿Qué tono te gusta más para jugar a ser otra versión de ti?', ['Coqueto', 'Dramático', 'Cómico', 'Otro']);
add('global_fun_challenges_013', 'free_text', 'fun-challenges', 'roleplay', 3, '¿Qué tipo de escena imaginaria te haría entrar más rápido en el juego?');
add('global_fun_challenges_014', 'multiple_choice', 'fun-challenges', 'roleplay', 3, '¿Qué te atrae más del roleplay en pareja?', ['Salir de rutina', 'Explorar otra energía', 'Reírnos distinto', 'Sentir más tensión']);
add('global_fun_challenges_015', 'hybrid', 'fun-challenges', 'roleplay', 4, '¿Qué nivel de improvisación disfrutas más?', ['Muy guiado', 'Mitad y mitad', 'Totalmente libre', 'Otro']);

add('global_fun_challenges_016', 'multiple_choice', 'fun-challenges', 'chaos', 3, '¿Qué clase de plan caótico te parece más divertido?', ['Salir sin rumbo', 'Aceptar un reto loco', 'Cambiar de idea a último minuto', 'Hacer algo prohibidamente tonto']);
add('global_fun_challenges_017', 'hybrid', 'fun-challenges', 'chaos', 3, '¿Qué caos toleras mejor si estás con la persona correcta?', ['Desorden', 'Improvisación total', 'Vergüenza pública leve', 'Otra cosa']);
add('global_fun_challenges_018', 'free_text', 'fun-challenges', 'chaos', 4, '¿Qué locura espontánea sí aceptarías una vez solo por la anécdota?');
add('global_fun_challenges_019', 'multiple_choice', 'fun-challenges', 'chaos', 4, '¿Qué te divierte más cuando todo sale distinto al plan?', ['La sorpresa', 'La complicidad', 'La adrenalina', 'El chiste posterior']);
add('global_fun_challenges_020', 'hybrid', 'fun-challenges', 'chaos', 4, '¿Qué prefieres arriesgar en una aventura improvisada?', ['Comodidad', 'Imagen', 'Tiempo', 'Otra cosa']);

// preferences
add('global_preferences_001', 'multiple_choice', 'preferences', 'dates', 1, '¿Qué plan de cita va más contigo?', ['Comer rico', 'Caminar y hablar', 'Actividad divertida', 'Quedarse en casa']);
add('global_preferences_002', 'hybrid', 'preferences', 'dates', 1, '¿Qué cita repetirías feliz sin cansarte?', ['Café largo', 'Noche de pelis', 'Salida sorpresa', 'Otra']);
add('global_preferences_003', 'free_text', 'preferences', 'dates', 1, '¿Qué hace que una cita simple se sienta perfecta para ti?');
add('global_preferences_004', 'multiple_choice', 'preferences', 'dates', 2, '¿Qué valoras más en un plan romántico?', ['Conversación', 'Ambiente', 'Detalle pensado', 'Comodidad']);
add('global_preferences_005', 'hybrid', 'preferences', 'dates', 2, 'Si eligieras una cita para reconectar, ¿cuál sería?', ['Escapada corta', 'Cena tranquila', 'Plan casero', 'Otra opción']);

add('global_preferences_006', 'multiple_choice', 'preferences', 'food', 1, '¿Qué comida eliges más fácil para disfrutar con alguien?', ['Pizza', 'Sushi', 'Parrilla', 'Postres']);
add('global_preferences_007', 'hybrid', 'preferences', 'food', 1, '¿Qué experiencia de comida te gusta más compartir?', ['Probar algo nuevo', 'Ir a lo seguro', 'Cocinar juntos', 'Otra']);
add('global_preferences_008', 'free_text', 'preferences', 'food', 2, '¿Qué tipo de comida te pone inmediatamente de buen humor?');
add('global_preferences_009', 'multiple_choice', 'preferences', 'food', 2, '¿Qué pesa más para ti en una salida a comer?', ['Sabor', 'Ambiente', 'Precio justo', 'Compañía']);
add('global_preferences_010', 'hybrid', 'preferences', 'food', 2, '¿Qué antojo te representa mejor en un día raro?', ['Algo dulce', 'Algo salado', 'Algo picante', 'Otro']);

add('global_preferences_011', 'multiple_choice', 'preferences', 'lifestyle', 2, '¿Qué ritmo de vida prefieres?', ['Activo y movido', 'Ordenado y predecible', 'Flexible', 'Lento y tranquilo']);
add('global_preferences_012', 'hybrid', 'preferences', 'lifestyle', 2, '¿Qué te recarga más fuera del trabajo?', ['Salir', 'Descansar en casa', 'Hacer algo creativo', 'Otra cosa']);
add('global_preferences_013', 'free_text', 'preferences', 'lifestyle', 3, '¿Qué pequeño lujo cotidiano disfrutas más que mucha gente no notaría?');
add('global_preferences_014', 'multiple_choice', 'preferences', 'lifestyle', 2, '¿Qué espacio te hace sentir mejor?', ['Uno minimalista', 'Uno acogedor', 'Uno con vida social', 'Uno muy privado']);
add('global_preferences_015', 'hybrid', 'preferences', 'lifestyle', 3, '¿Qué hábito te gustaría compartir más con tu pareja?', ['Moverse juntos', 'Comer mejor', 'Dormir mejor', 'Otro']);

add('global_preferences_016', 'multiple_choice', 'preferences', 'gifts', 2, '¿Qué regalo te emociona más recibir?', ['Algo útil', 'Algo simbólico', 'Una experiencia', 'Algo muy personal']);
add('global_preferences_017', 'hybrid', 'preferences', 'gifts', 2, '¿Qué hace que un regalo sí te llegue al corazón?', ['Que me conozca', 'Que tenga intención', 'Que me sorprenda', 'Otra cosa']);
add('global_preferences_018', 'free_text', 'preferences', 'gifts', 2, '¿Qué tipo de detalle te hace sentir más visto por alguien?');
add('global_preferences_019', 'multiple_choice', 'preferences', 'gifts', 3, '¿Qué prefieres regalar tú?', ['Algo pensado', 'Algo divertido', 'Algo compartible', 'Algo que dure']);
add('global_preferences_020', 'hybrid', 'preferences', 'gifts', 3, '¿Qué detalle vale más para ti aunque cueste poco?', ['Una carta', 'Un objeto pequeño', 'Tiempo dedicado', 'Otro']);

// scenarios
add('global_scenarios_001', 'multiple_choice', 'scenarios', 'dream-date', 2, 'Si pudieras elegir una cita soñada para mañana, ¿cuál sería?', ['Frente al mar', 'En una ciudad nueva', 'En casa perfecta', 'En un lugar inesperado']);
add('global_scenarios_002', 'hybrid', 'scenarios', 'dream-date', 2, '¿Qué elemento no puede faltar en tu cita ideal?', ['Buena conversación', 'Ambiente bonito', 'Sorpresa', 'Otro']);
add('global_scenarios_003', 'free_text', 'scenarios', 'dream-date', 2, '¿Qué detalle convertiría una cita normal en una cita soñada para ti?');
add('global_scenarios_004', 'multiple_choice', 'scenarios', 'dream-date', 3, '¿Qué prefieres en un plan ideal?', ['Más intimidad', 'Más aventura', 'Más elegancia', 'Más espontaneidad']);
add('global_scenarios_005', 'hybrid', 'scenarios', 'dream-date', 3, 'Si alguien te prepara una cita sorpresa, ¿qué tono te gustaría más?', ['Romántico', 'Divertido', 'Sensual', 'Otro']);

add('global_scenarios_006', 'multiple_choice', 'scenarios', 'weekend-plan', 1, 'Llega un fin de semana libre, ¿qué eliges primero?', ['Descansar', 'Salir mucho', 'Ver amigos', 'Hacer plan de pareja']);
add('global_scenarios_007', 'hybrid', 'scenarios', 'weekend-plan', 1, '¿Qué plan de fin de semana te deja más satisfecho?', ['Uno tranquilo', 'Uno social', 'Uno con aventura', 'Otro']);
add('global_scenarios_008', 'free_text', 'scenarios', 'weekend-plan', 2, '¿Cómo sería tu sábado ideal si solo dependiera de tu ánimo?');
add('global_scenarios_009', 'multiple_choice', 'scenarios', 'weekend-plan', 2, '¿Qué prefieres sacrificar en un finde perfecto?', ['Dormir más', 'Ahorrar', 'Ordenar pendientes', 'Ver otras personas']);
add('global_scenarios_010', 'hybrid', 'scenarios', 'weekend-plan', 2, 'Si hay poco tiempo, ¿qué rescatas igual?', ['Un desayuno largo', 'Una salida corta', 'Un momento íntimo', 'Otra cosa']);

add('global_scenarios_011', 'multiple_choice', 'scenarios', 'vacation-mode', 2, 'En vacaciones, ¿qué versión tuya aparece más?', ['La relajada', 'La exploradora', 'La romántica', 'La desordenada feliz']);
add('global_scenarios_012', 'hybrid', 'scenarios', 'vacation-mode', 2, '¿Qué plan te llama más en un viaje?', ['Descubrir lugares', 'Descansar rico', 'Comer todo', 'Otro']);
add('global_scenarios_013', 'free_text', 'scenarios', 'vacation-mode', 3, '¿Qué necesita tener un viaje para que lo recuerdes con cariño de verdad?');
add('global_scenarios_014', 'multiple_choice', 'scenarios', 'vacation-mode', 3, '¿Qué pesa más al elegir destino?', ['Paisaje', 'Comodidad', 'Experiencias', 'Con quién voy']);
add('global_scenarios_015', 'hybrid', 'scenarios', 'vacation-mode', 3, '¿Qué te haría disfrutar más un viaje en pareja?', ['Agenda flexible', 'Momentos planeados', 'Mucho tiempo solos', 'Otra cosa']);

add('global_scenarios_016', 'multiple_choice', 'scenarios', 'home-vs-out', 1, 'Si hoy pudieras elegir sin negociar, ¿qué prefieres?', ['Quedarme en casa', 'Salir un rato', 'Plan mixto', 'Depende del mood']);
add('global_scenarios_017', 'hybrid', 'scenarios', 'home-vs-out', 1, '¿Qué gana más seguido en ti un viernes por la noche?', ['Sofá', 'Cena afuera', 'Plan improvisado', 'Otra opción']);
add('global_scenarios_018', 'free_text', 'scenarios', 'home-vs-out', 2, '¿Qué tendría que pasar para que cambies un plan de casa por salir?');
add('global_scenarios_019', 'multiple_choice', 'scenarios', 'home-vs-out', 2, '¿Qué disfrutas más de quedarte?', ['La intimidad', 'El descanso', 'El control del ambiente', 'La comodidad']);
add('global_scenarios_020', 'hybrid', 'scenarios', 'home-vs-out', 2, '¿Qué disfrutas más de salir?', ['La energía', 'La novedad', 'La conexión distinta', 'Otra cosa']);

// hot-takes
add('global_hot_takes_001', 'multiple_choice', 'hot-takes', 'opinions', 3, '¿Qué pesa más para ti al formar una opinión fuerte sobre alguien?', ['Cómo trata a otros', 'Cómo maneja presión', 'Cómo habla de su pasado', 'Cómo escucha']);
add('global_hot_takes_002', 'hybrid', 'hot-takes', 'opinions', 3, '¿Qué postura te atrae más en una conversación intensa?', ['La honesta', 'La bien argumentada', 'La valiente', 'Otra']);
add('global_hot_takes_003', 'free_text', 'hot-takes', 'opinions', 3, '¿Qué tema cotidiano suele mostrar más rápido si conectas o no con alguien?');
add('global_hot_takes_004', 'multiple_choice', 'hot-takes', 'opinions', 3, '¿Qué te parece más importante en una opinión ajena?', ['Que sea auténtica', 'Que tenga matices', 'Que se sostenga con hechos', 'Que respete al otro']);
add('global_hot_takes_005', 'hybrid', 'hot-takes', 'opinions', 4, '¿Qué te hace respetar una opinión distinta a la tuya?', ['La calma', 'La coherencia', 'La apertura', 'Otra cosa']);

add('global_hot_takes_006', 'multiple_choice', 'hot-takes', 'debates', 3, '¿Cómo prefieres discutir una diferencia?', ['Con humor', 'A fondo', 'Poco a poco', 'Solo si vale la pena']);
add('global_hot_takes_007', 'hybrid', 'hot-takes', 'debates', 3, '¿Qué debate te engancha más?', ['Valores', 'Relaciones', 'Estilo de vida', 'Otro']);
add('global_hot_takes_008', 'free_text', 'hot-takes', 'debates', 4, '¿Qué tipo de desacuerdo disfrutas porque te activa la cabeza sin romper el clima?');
add('global_hot_takes_009', 'multiple_choice', 'hot-takes', 'debates', 4, '¿Qué mata más un buen debate para ti?', ['La soberbia', 'No escuchar', 'Repetir lo mismo', 'Tomarlo personal']);
add('global_hot_takes_010', 'hybrid', 'hot-takes', 'debates', 4, '¿Qué prefieres ganar en un debate con tu pareja?', ['Comprensión', 'Punto medio', 'Risa al final', 'Otra cosa']);

add('global_hot_takes_011', 'multiple_choice', 'hot-takes', 'controversial', 4, '¿Qué postura te resulta más atractiva en alguien?', ['Que diga lo que piensa', 'Que sepa cuándo callar', 'Que cambie si aprende', 'Que no siga a la mayoría']);
add('global_hot_takes_012', 'hybrid', 'hot-takes', 'controversial', 4, '¿Qué tan cómodo te sientes con personas polarizantes?', ['Me atraen', 'Me cansan', 'Depende del tema', 'Otra postura']);
add('global_hot_takes_013', 'free_text', 'hot-takes', 'controversial', 4, '¿Qué idea “impopular” tuya dice bastante de tu personalidad?');
add('global_hot_takes_014', 'multiple_choice', 'hot-takes', 'controversial', 4, '¿Qué prefieres en alguien con opiniones fuertes?', ['Que argumente bien', 'Que tenga empatía', 'Que no imponga', 'Que sea consistente']);
add('global_hot_takes_015', 'hybrid', 'hot-takes', 'controversial', 5, '¿Qué te incomoda más en una postura extrema?', ['La rigidez', 'La agresividad', 'La falta de autocrítica', 'Otra cosa']);

add('global_hot_takes_016', 'multiple_choice', 'hot-takes', 'red-flags', 4, '¿Qué red flag personal te espanta más al inicio?', ['Incoherencia', 'Frialdad', 'Necesidad de control', 'Victimismo constante']);
add('global_hot_takes_017', 'hybrid', 'hot-takes', 'red-flags', 4, '¿Qué señal temprana te hace bajar el interés más rápido?', ['Mala escucha', 'Poca empatía', 'Falta de respeto', 'Otra']);
add('global_hot_takes_018', 'free_text', 'hot-takes', 'red-flags', 5, '¿Qué conducta te hace pensar casi de inmediato “aquí no es”?');
add('global_hot_takes_019', 'multiple_choice', 'hot-takes', 'red-flags', 5, '¿Qué te parece más difícil de tolerar si lo ves pronto?', ['Celos disfrazados', 'Desprecio sutil', 'Mentiras pequeñas', 'Falta de responsabilidad']);
add('global_hot_takes_020', 'hybrid', 'hot-takes', 'red-flags', 5, '¿Qué red flag te parece peor porque mucha gente la minimiza?', ['Control en nombre del amor', 'Humor hiriente', 'Ambigüedad constante', 'Otra cosa']);

// fantasy
add('global_fantasy_001', 'multiple_choice', 'fantasy', 'secret-wishes', 3, '¿Qué deseo secreto te ilusiona más compartir algún día?', ['Una aventura especial', 'Un plan romántico grande', 'Una versión más libre de ti', 'Una sorpresa atrevida']);
add('global_fantasy_002', 'hybrid', 'fantasy', 'secret-wishes', 3, '¿Qué tipo de deseo te da más curiosidad explorar?', ['Emocional', 'Sensorial', 'De juego', 'Otro']);
add('global_fantasy_003', 'free_text', 'fantasy', 'secret-wishes', 4, '¿Qué fantasía personal te gustaría decir sin sentirte juzgado?');
add('global_fantasy_004', 'multiple_choice', 'fantasy', 'secret-wishes', 3, '¿Qué hace más atractiva una fantasía para ti?', ['La confianza', 'Lo prohibido leve', 'La conexión emocional', 'La sorpresa']);
add('global_fantasy_005', 'hybrid', 'fantasy', 'secret-wishes', 4, '¿Qué te anima más a contar un deseo guardado?', ['Sentirme seguro', 'Que me lo pregunten bien', 'Mucha confianza', 'Otra cosa']);

add('global_fantasy_006', 'multiple_choice', 'fantasy', 'alternate-universe', 2, 'Si vivieras otra versión de tu vida, ¿qué te tentaría más?', ['Ser más aventurero', 'Ser más libre', 'Ser más romántico', 'Ser más atrevido']);
add('global_fantasy_007', 'hybrid', 'fantasy', 'alternate-universe', 2, 'En un universo alterno, ¿qué tipo de historia te gustaría vivir?', ['De película', 'Muy tranquila', 'Intensa', 'Otra']);
add('global_fantasy_008', 'free_text', 'fantasy', 'alternate-universe', 3, '¿Qué versión imaginaria de ti crees que sorprendería más a tu pareja?');
add('global_fantasy_009', 'multiple_choice', 'fantasy', 'alternate-universe', 3, '¿Qué te atrae más de imaginar otra vida?', ['Cambiar decisiones', 'Probar otro ritmo', 'Reinventarte', 'Encontrar otro tipo de amor']);
add('global_fantasy_010', 'hybrid', 'fantasy', 'alternate-universe', 3, 'Si jugaras a ser otra persona por una noche, ¿qué energía elegirías?', ['Segura', 'Misteriosa', 'Salvaje', 'Otra']);

add('global_fantasy_011', 'multiple_choice', 'fantasy', 'power-dynamics', 4, '¿Qué dinámica te intriga más en una fantasía compartida?', ['Guiar', 'Dejarme llevar', 'Alternar', 'Negociarlo todo antes']);
add('global_fantasy_012', 'hybrid', 'fantasy', 'power-dynamics', 4, '¿Qué te hace sentir más cómodo al explorar poder y control?', ['Límites claros', 'Mucha confianza', 'Señales acordadas', 'Otra cosa']);
add('global_fantasy_013', 'free_text', 'fantasy', 'power-dynamics', 5, '¿Qué aspecto de la dinámica de poder te parece más interesante explorar con seguridad?');
add('global_fantasy_014', 'multiple_choice', 'fantasy', 'power-dynamics', 4, '¿Qué prefieres sentir en una dinámica intensa?', ['Seguridad', 'Tensión', 'Entrega', 'Juego mental']);
add('global_fantasy_015', 'hybrid', 'fantasy', 'power-dynamics', 5, '¿Qué te ayudaría más a disfrutar una fantasía de control?', ['Hablarla antes', 'Ir de a poco', 'Conocer muy bien al otro', 'Otra cosa']);

add('global_fantasy_016', 'multiple_choice', 'fantasy', 'what-if', 2, 'Si nadie juzgara nada, ¿qué elegirías probar primero?', ['Un plan raro', 'Una conversación muy honesta', 'Una versión más valiente de mí', 'Un juego distinto']);
add('global_fantasy_017', 'hybrid', 'fantasy', 'what-if', 2, '¿Qué “qué pasaría si...” te atrae más?', ['Si me suelto más', 'Si digo todo', 'Si cambio el guion', 'Otro']);
add('global_fantasy_018', 'free_text', 'fantasy', 'what-if', 3, '¿Qué situación imaginaria te tienta porque revela una parte tuya poco vista?');
add('global_fantasy_019', 'multiple_choice', 'fantasy', 'what-if', 3, '¿Qué te divierte más de imaginar posibilidades?', ['La emoción', 'La libertad', 'La conexión', 'La sorpresa']);
add('global_fantasy_020', 'hybrid', 'fantasy', 'what-if', 4, 'Si pudieras cumplir una fantasía sencilla pero muy tú, ¿cuál te importaría más?', ['Que sea íntima', 'Que sea memorable', 'Que sea atrevida', 'Otra cosa']);

if (rows.length !== 200) {
  throw new Error(`Se esperaban 200 filas y se generaron ${rows.length}.`);
}

const jsonPath = path.join(outDir, 'questions_20_por_categoria.json');
fs.writeFileSync(jsonPath, `${JSON.stringify(rows, null, 2)}\n`, 'utf8');

const worksheet = XLSX.utils.json_to_sheet(rows);
const workbook = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(workbook, worksheet, 'Preguntas');
const xlsxBuffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
fs.writeFileSync(path.join(outDir, 'questions_20_por_categoria.xlsx'), xlsxBuffer);

console.log(`Generadas ${rows.length} preguntas.`);
console.log(jsonPath);
