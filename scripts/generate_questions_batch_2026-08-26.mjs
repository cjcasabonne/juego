import fs from 'node:fs';
import path from 'node:path';

const rows = [];

function opt(...texts) {
  return texts.map((t, i) => ({ id: `opt_${i + 1}`, text: t }));
}

function add(category, subcategory, type, intensity, text, options = null) {
  rows.push({ category, subcategory, type, intensity, text, options });
}

// icebreakers (6)
add('icebreakers', 'quick-picks', 'multiple_choice', 1, '¿Qué gesto usas casi siempre para abrir una conversación con alguien que acabas de conocer?', opt('una sonrisa', 'un comentario curioso', 'una pregunta directa', 'un chiste rápido'));
add('icebreakers', 'quick-picks', 'free_text', 1, '¿Qué señal te confirma en los primeros minutos que quieres seguir hablando con alguien?');
add('icebreakers', 'first-impressions', 'hybrid', 2, '¿Qué detalle de la energía de alguien te hace sentir cómodo de inmediato?', opt('su calma', 'su seguridad', 'su curiosidad', 'otra cosa'));
add('icebreakers', 'first-impressions', 'multiple_choice', 1, '¿Qué parte de la forma de hablar de alguien te genera más confianza al conocerlo?', opt('el tono', 'la claridad', 'la pausa al escuchar', 'el humor'));
add('icebreakers', 'daily-habits', 'hybrid', 2, '¿Qué costumbre tuya del fin de semana crees que sorprendería a alguien que recién te conoce?', opt('dormir hasta tarde', 'planear todo', 'no planear nada', 'otra cosa'));
add('icebreakers', 'would-you-rather', 'free_text', 2, '¿Preferirías que una cita salga tal cual la imaginaste o que te sorprenda por completo?');

// romantic (6)
add('romantic', 'sweet-moments', 'multiple_choice', 1, '¿Qué gesto cotidiano te hace sentir cuidado sin que nadie diga nada?', opt('un café servido a tiempo', 'una llamada sin motivo', 'un abrazo espontáneo', 'un mensaje de buenos días'));
add('romantic', 'sweet-moments', 'free_text', 2, '¿Qué momento breve del día se siente más tierno cuando lo comparten en silencio?');
add('romantic', 'memories', 'hybrid', 3, '¿Qué tipo de recuerdo prefieres guardar aunque el tiempo pase?', opt('uno divertido', 'uno emotivo', 'uno espontáneo', 'otro tipo'));
add('romantic', 'memories', 'multiple_choice', 2, '¿Qué elemento hace que un recuerdo se vuelva imborrable para ti?', opt('con quién estabas', 'lo que sentiste', 'lo inesperado', 'el lugar'));
add('romantic', 'future-together', 'hybrid', 3, '¿Qué meta compartida te gustaría empezar a construir este año?', opt('un proyecto', 'un viaje', 'un hábito nuevo', 'otra meta'));
add('romantic', 'love-language', 'free_text', 2, '¿Qué forma de cariño sientes que das más de lo que recibes?');

// sexy-questions (6)
add('sexy-questions', 'light', 'multiple_choice', 2, '¿Qué ambiente te predispone más a un momento romántico sin prisa?', opt('luz tenue', 'música suave', 'silencio cómodo', 'cercanía física'));
add('sexy-questions', 'light', 'free_text', 2, '¿Qué gesto sutil de tu pareja te genera más conexión sin que diga nada?');
add('sexy-questions', 'flirty', 'hybrid', 3, '¿Qué tipo de mensaje te deja pensando en la otra persona el resto del día?', opt('uno directo', 'uno misterioso', 'uno con humor', 'otro tipo'));
add('sexy-questions', 'flirty', 'multiple_choice', 2, '¿Qué prefieres cuando notas que hay química evidente?', opt('acercarte tú', 'esperar que se acerquen', 'jugar con el momento', 'decirlo directo'));
add('sexy-questions', 'spicy', 'hybrid', 4, '¿Qué prefieres cuando la tensión sube pero nadie lo dice en voz alta?', opt('seguir el juego', 'romper el silencio', 'esperar una señal clara', 'cambiar de tema'));
add('sexy-questions', 'savage', 'free_text', 5, '¿Qué fantasía intensa mantienes en secreto porque te da pudor decirla en voz alta?');

// deep-talk (6)
add('deep-talk', 'values', 'multiple_choice', 3, '¿Qué valor tuyo se pone más a prueba cuando estás cansado o de mal humor?', opt('la paciencia', 'la honestidad', 'el respeto', 'la calma'));
add('deep-talk', 'values', 'free_text', 3, '¿Qué creencia personal estarías dispuesto a replantear si notaras que te hace daño?');
add('deep-talk', 'fears', 'hybrid', 4, '¿Qué miedo tuyo aparece justo cuando sientes que todo va bien?', opt('perder lo logrado', 'ser abandonado', 'decepcionar', 'no merecerlo'));
add('deep-talk', 'fears', 'multiple_choice', 4, '¿Qué situación despierta más rápido un miedo que creías superado?', opt('el silencio prolongado', 'una crítica inesperada', 'sentirte ignorado', 'un cambio repentino'));
add('deep-talk', 'dreams', 'hybrid', 3, '¿Qué sueño tuyo depende más de tu decisión que de la suerte?', opt('uno profesional', 'uno personal', 'uno creativo', 'otro tipo'));
add('deep-talk', 'identity', 'free_text', 4, '¿Qué parte de ti solo aparece cuando sientes que nadie te está juzgando?');

// relationship (6)
add('relationship', 'communication', 'multiple_choice', 3, '¿Qué necesitas primero cuando algo te molestó pero no quieres exagerar?', opt('tiempo para pensar', 'decirlo de inmediato', 'que pregunten cómo estás', 'un espacio tranquilo'));
add('relationship', 'communication', 'free_text', 3, '¿Qué te frena más para iniciar una conversación difícil con tu pareja aunque sepas que es necesaria?');
add('relationship', 'trust', 'hybrid', 4, '¿Qué comportamiento repetido reconstruye tu confianza mejor que una promesa grande?', opt('la puntualidad', 'la transparencia', 'el seguimiento constante', 'la coherencia'));
add('relationship', 'trust', 'multiple_choice', 3, '¿Qué acción constante te convence más de que puedes confiar en alguien?', opt('que cumpla lo que dice', 'que sea claro', 'que no exagere', 'que escuche de verdad'));
add('relationship', 'boundaries', 'hybrid', 3, '¿Qué límite personal prefieres establecer antes de que una relación avance demasiado rápido?', opt('mi tiempo a solas', 'mi forma de comunicarme', 'mi espacio personal', 'otro límite'));
add('relationship', 'conflict', 'free_text', 4, '¿Qué necesitas escuchar justo después de una discusión fuerte para bajar la guardia?');

// fun-challenges (6)
add('fun-challenges', 'dares', 'multiple_choice', 2, '¿Qué tipo de reto aceptarías sin pensarlo si tu pareja te lo propone?', opt('uno ridículo', 'uno creativo', 'uno de valentía', 'uno romántico'));
add('fun-challenges', 'dares', 'free_text', 2, '¿Qué reto pequeño te daría más risa nerviosa antes de aceptarlo?');
add('fun-challenges', 'missions', 'hybrid', 2, '¿Qué actividad corta en pareja les ayudaría a sentirse más unidos esta semana?', opt('cocinar algo nuevo', 'salir sin plan', 'hablar de un tema pendiente', 'otra actividad'));
add('fun-challenges', 'missions', 'multiple_choice', 1, '¿Qué tipo de misión de pareja te motiva más a cumplir?', opt('una sorpresa', 'un reto físico', 'una conversación honesta', 'una salida espontánea'));
add('fun-challenges', 'roleplay', 'hybrid', 3, '¿Qué tono de personaje te divertiría más interpretar por una noche?', opt('misterioso', 'cómico', 'seguro', 'dramático'));
add('fun-challenges', 'chaos', 'free_text', 3, '¿Qué locura improvisada dirías que sí sin pensarlo si tu pareja te la propone hoy mismo?');

// preferences (6)
add('preferences', 'dates', 'multiple_choice', 1, '¿Qué tipo de cita elegirías si solo tuvieras una tarde libre?', opt('un café largo', 'una caminata', 'ver una película', 'cocinar juntos'));
add('preferences', 'dates', 'free_text', 2, '¿Qué momento breve de una cita común te hace sentir que fue mejor de lo esperado?');
add('preferences', 'food', 'hybrid', 1, '¿Qué comida te recuerda enseguida un buen momento compartido con alguien?', opt('algo casero', 'algo nuevo', 'algo dulce', 'algo picante'));
add('preferences', 'food', 'multiple_choice', 2, '¿Qué prefieres cuando planean una cena especial en casa?', opt('cocinar juntos', 'pedir algo rico', 'probar una receta nueva', 'mantener lo de siempre'));
add('preferences', 'lifestyle', 'hybrid', 2, '¿Qué tanto cederías de tu estilo de vida actual por encajar mejor con el de tu pareja?', opt('totalmente', 'en parte', 'poco', 'depende de qué'));
add('preferences', 'gifts', 'free_text', 2, '¿Qué tipo de detalle pequeño te haría sentir realmente pensado?');

// scenarios (6)
add('scenarios', 'dream-date', 'multiple_choice', 2, '¿Qué escenario elegirías para una cita que quieras recordar siempre?', opt('frente al mar', 'en la ciudad', 'en casa arreglada', 'en un lugar nuevo'));
add('scenarios', 'dream-date', 'free_text', 3, '¿Qué elemento sorpresa transformaría una cita común en un recuerdo especial?');
add('scenarios', 'weekend-plan', 'hybrid', 1, '¿Qué no puede faltar para que un domingo se sienta completo en pareja?', opt('dormir hasta tarde', 'salir a caminar', 'ver a amigos', 'quedarse en pareja'));
add('scenarios', 'weekend-plan', 'multiple_choice', 1, '¿Qué prioriza más tu sábado libre?', opt('descansar', 'socializar', 'hacer algo productivo', 'planear algo con tu pareja'));
add('scenarios', 'vacation-mode', 'hybrid', 2, '¿Qué destino elegirías para una escapada corta de fin de semana?', opt('playa', 'montaña', 'ciudad nueva', 'quedarse cerca'));
add('scenarios', 'home-vs-out', 'free_text', 1, '¿Qué detalle hace que una noche sin salir se sienta tan buena como un plan elaborado?');

// hot-takes (6)
add('hot-takes', 'opinions', 'multiple_choice', 3, '¿Qué idea sobre el amor defendías antes y hoy ves distinto?', opt('creer en el amor a primera vista', 'pensar que todo se soluciona hablando', 'creer que los opuestos se atraen', 'otra idea'));
add('hot-takes', 'opinions', 'free_text', 3, '¿Qué patrón dañino ves repetirse en muchas relaciones sin que la gente lo note?');
add('hot-takes', 'debates', 'hybrid', 3, '¿Qué debate clásico de pareja te parece que no tiene una única respuesta correcta?', opt('gastos compartidos', 'tiempo con amigos', 'redes sociales', 'celos'));
add('hot-takes', 'debates', 'multiple_choice', 2, '¿Qué postura sobre las relaciones a distancia te parece más realista?', opt('funcionan si hay confianza', 'son más difíciles de lo que parecen', 'dependen del tiempo', 'no son para todos'));
add('hot-takes', 'controversial', 'hybrid', 4, '¿Con cuál de estas posturas sobre el amor estarías de acuerdo aunque incomode?', opt('el amor no siempre basta', 'la rutina también es amor', 'los celos no son prueba de cariño', 'otra postura'));
add('hot-takes', 'red-flags', 'free_text', 4, '¿Qué gesto discreto te hace bajar la velocidad antes de confiar del todo en alguien?');

// fantasy (6)
add('fantasy', 'secret-wishes', 'multiple_choice', 3, '¿Qué necesitas sentir para dejar de guardarte un deseo que llevas tiempo pensando?', opt('mucha confianza', 'el momento correcto', 'que lo pregunten', 'seguridad total'));
add('fantasy', 'secret-wishes', 'free_text', 4, '¿Qué deseo pequeño llevas guardando solo porque nunca ha surgido el momento correcto?');
add('fantasy', 'alternate-universe', 'hybrid', 2, '¿Qué decisión importante cambiarías primero si vivieras una vida distinta?', opt('dónde vivo', 'a quién elegí', 'mi trabajo', 'otra decisión'));
add('fantasy', 'alternate-universe', 'multiple_choice', 3, 'Si pudieras revivir el momento exacto en que se conocieron, ¿qué mantendrías igual sin dudarlo?', opt('nada', 'el lugar', 'lo que dije', 'el momento'));
add('fantasy', 'power-dynamics', 'hybrid', 4, '¿Qué necesitas sentir antes de ceder el control en un momento íntimo?', opt('confianza total', 'límites claros', 'mucha conexión', 'seguridad propia'));
add('fantasy', 'what-if', 'free_text', 3, '¿Qué "y si..." sobre ustedes dos te gustaría finalmente resolver?');

if (rows.length !== 60) {
  throw new Error(`Se esperaban 60 filas y se generaron ${rows.length}.`);
}

const outDir = path.resolve('uploads');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'questions_60_batch_2026-08-26.json'), `${JSON.stringify(rows, null, 2)}\n`, 'utf8');

function esc(s) {
  return s.replace(/'/g, "''");
}

const values = rows.map((r) => {
  const optionsSql = r.options ? `'${esc(JSON.stringify(r.options))}'::jsonb` : 'NULL';
  return `(NULL, '${r.type}', '${esc(r.category)}', '${esc(r.subcategory)}', ${r.intensity}, '${esc(r.text)}', ${optionsSql}, true)`;
}).join(',\n');

const sql = `INSERT INTO questions (couple_id, type, category, subcategory, intensity, text, options, is_active)\nVALUES\n${values}\nRETURNING id;\n`;

fs.writeFileSync(path.join(outDir, 'insert_batch60.sql'), sql, 'utf8');

const dupCheckTexts = rows.map((r) => `'${esc(r.text)}'`).join(', ');
fs.writeFileSync(path.join(outDir, 'dup_check.sql'), `SELECT text FROM questions WHERE text = ANY(ARRAY[${dupCheckTexts}]);\n`, 'utf8');

console.log('rows:', rows.length);
console.log('by category:');
const byCat = {};
for (const r of rows) byCat[r.category] = (byCat[r.category] || 0) + 1;
console.log(byCat);
