import json

# Taxonomía completa del proyecto
TAXONOMY = {
  "icebreakers": ["quick-picks","first-impressions","daily-habits","would-you-rather"],
  "romantic": ["sweet-moments","memories","future-together","love-language"],
  "sexy-questions": ["light","flirty","spicy","savage"],
  "deep-talk": ["values","fears","dreams","identity"],
  "relationship": ["communication","trust","boundaries","conflict"],
  "fun-challenges": ["dares","missions","roleplay","chaos"],
  "preferences": ["dates","food","lifestyle","gifts"],
  "scenarios": ["dream-date","weekend-plan","vacation-mode","home-vs-out"],
  "hot-takes": ["opinions","debates","controversial","red-flags"],
  "fantasy": ["secret-wishes","alternate-universe","power-dynamics","what-if"],
}

def opts(*args):
    return [{"id": f"opt_{i+1}", "text": t} for i,t in enumerate(args)]

# 60 preguntas diseñadas (6 por categoría × 10 categorías)
CANDIDATES = [
  # ─── icebreakers ───
  {"type":"multiple_choice","category":"icebreakers","subcategory":"quick-picks","intensity":1,
   "text":"¿Cuál es tu manera favorita de romper el silencio incómodo?",
   "options":opts("haciendo una pregunta","haciendo un chiste","esperando que el otro empiece","proponiendo hacer algo juntos")},
  {"type":"hybrid","category":"icebreakers","subcategory":"first-impressions","intensity":2,
   "text":"¿Qué detalle físico o gestual notas primero en alguien que te interesa?",
   "options":opts("los ojos","la sonrisa","las manos","cómo se mueve")},
  {"type":"multiple_choice","category":"icebreakers","subcategory":"daily-habits","intensity":1,
   "text":"¿A qué hora del día te sientes más tú mismo?",
   "options":opts("por la mañana","a mediodía","por la tarde","en la noche")},
  {"type":"hybrid","category":"icebreakers","subcategory":"would-you-rather","intensity":2,
   "text":"¿Qué preferirías en una primera cita: conversación profunda o actividad divertida?",
   "options":opts("conversación profunda","actividad divertida","mezcla de las dos","depende del plan")},
  {"type":"free_text","category":"icebreakers","subcategory":"quick-picks","intensity":1,
   "text":"¿Qué pregunta te define mejor cuando estás conociendo a alguien?",
   "options":None},
  {"type":"multiple_choice","category":"icebreakers","subcategory":"first-impressions","intensity":2,
   "text":"¿Qué te dice más de alguien cuando lo conoces por primera vez?",
   "options":opts("cómo habla de los demás","su sentido del humor","qué hace con el silencio","cómo reacciona a lo inesperado")},

  # ─── romantic ───
  {"type":"multiple_choice","category":"romantic","subcategory":"sweet-moments","intensity":2,
   "text":"¿Qué gesto pequeño te hace sentir más querido en el día a día?",
   "options":opts("un mensaje que no venía al caso","que recuerden algo que dije","un toque sin motivo","que preparen algo sin pedir nada a cambio")},
  {"type":"free_text","category":"romantic","subcategory":"memories","intensity":3,
   "text":"¿Qué momento de una relación pasada recuerdas con más ternura, aunque ya no duela?",
   "options":None},
  {"type":"hybrid","category":"romantic","subcategory":"future-together","intensity":3,
   "text":"¿Qué imagen del futuro juntos te emociona más imaginar?",
   "options":opts("hacer un viaje largo","tener una rutina cómoda","construir algo juntos","envejecer riéndonos de las mismas cosas")},
  {"type":"multiple_choice","category":"romantic","subcategory":"love-language","intensity":2,
   "text":"¿Cómo prefieres que alguien te demuestre que piensa en ti?",
   "options":opts("diciéndolo con palabras","con un detalle inesperado","con tiempo de calidad","con contacto físico")},
  {"type":"hybrid","category":"romantic","subcategory":"sweet-moments","intensity":2,
   "text":"¿Qué momento del día te gustaría compartir siempre con tu pareja?",
   "options":opts("el café o desayuno","el tiempo libre por la tarde","el momento justo antes de dormir","el primer mensaje del día")},
  {"type":"free_text","category":"romantic","subcategory":"future-together","intensity":3,
   "text":"¿Qué cosa concreta quisieras hacer con tu pareja que todavía no han hecho?",
   "options":None},

  # ─── sexy-questions ───
  {"type":"multiple_choice","category":"sexy-questions","subcategory":"light","intensity":2,
   "text":"¿Qué parte del cuerpo de alguien encuentras más atractiva sin que sea la obvia?",
   "options":opts("la nuca","las manos","la espalda","la voz cuando baja un tono")},
  {"type":"hybrid","category":"sexy-questions","subcategory":"flirty","intensity":3,
   "text":"¿Qué tipo de mensaje te hace sonreír aunque estés ocupado?",
   "options":opts("uno que me recuerde en algo específico","uno que sea pura tontería","uno que diga lo que no se dice en persona","uno que pida verte pronto")},
  {"type":"free_text","category":"sexy-questions","subcategory":"spicy","intensity":4,
   "text":"¿Qué es lo más valiente que has hecho o dicho para mostrar lo que deseabas?",
   "options":None},
  {"type":"multiple_choice","category":"sexy-questions","subcategory":"light","intensity":2,
   "text":"¿Qué ambiente te pone más romántico de entrada?",
   "options":opts("música baja","poca luz","olor a algo rico","silencio cómplice")},
  {"type":"hybrid","category":"sexy-questions","subcategory":"flirty","intensity":3,
   "text":"¿Qué tipo de coqueteo te parece más irresistible?",
   "options":opts("contacto visual que dura demasiado","un comentario que no es muy sutil","fingir que no está pasando nada","iniciar algo sabiendo que el otro quiere lo mismo")},
  {"type":"free_text","category":"sexy-questions","subcategory":"savage","intensity":5,
   "text":"¿Qué deseo tuyo te sorprende que todavía no hayas actuado?",
   "options":None},

  # ─── deep-talk ───
  {"type":"multiple_choice","category":"deep-talk","subcategory":"values","intensity":3,
   "text":"¿Qué te cuesta más cuando tus valores chocan con los de alguien que amas?",
   "options":opts("ceder aunque crea tener razón","defenderme sin herir","aceptar que somos distintos","pedir que la otra persona cambie")},
  {"type":"free_text","category":"deep-talk","subcategory":"fears","intensity":4,
   "text":"¿Qué miedo tuyo crees que no tiene explicación racional pero igual lo sientes?",
   "options":None},
  {"type":"hybrid","category":"deep-talk","subcategory":"dreams","intensity":3,
   "text":"¿Qué parte de tu sueño más importante no depende de nadie más que de ti?",
   "options":opts("la decisión de empezar","la constancia","creer que es posible","elegir no rendirse")},
  {"type":"multiple_choice","category":"deep-talk","subcategory":"identity","intensity":4,
   "text":"¿Qué parte de tu identidad sientes que pocas personas conocen de verdad?",
   "options":opts("mi humor real","mis miedos profundos","cómo pienso cuando estoy solo","lo que me mueve sin que nadie lo vea")},
  {"type":"hybrid","category":"deep-talk","subcategory":"fears","intensity":5,
   "text":"¿Qué temor te haría reconsiderar una relación que en todo lo demás parece perfecta?",
   "options":opts("que no me vea realmente","que cambie con el tiempo","que me limite crecer","que deje de quererme")},
  {"type":"multiple_choice","category":"deep-talk","subcategory":"dreams","intensity":3,
   "text":"¿Cuánto espacio ocupan tus sueños personales en tu vida de pareja ideal?",
   "options":opts("son el centro de todo","deben convivir en equilibrio","los adapto según la pareja","los guardo como algo solo mío")},

  # ─── relationship ───
  {"type":"hybrid","category":"relationship","subcategory":"communication","intensity":3,
   "text":"¿Cómo prefieres que alguien te diga que algo le molestó?",
   "options":opts("en el momento","cuando se calma","por escrito","esperando que yo lo note")},
  {"type":"free_text","category":"relationship","subcategory":"trust","intensity":4,
   "text":"¿Qué cosa concreta haría que dejaras de confiar en alguien que amas?",
   "options":None},
  {"type":"multiple_choice","category":"relationship","subcategory":"boundaries","intensity":3,
   "text":"¿Qué límite tuyo es más difícil de mantener bajo presión emocional?",
   "options":opts("el tiempo personal","la privacidad","el ritmo de la relación","lo que comparto sobre mí")},
  {"type":"hybrid","category":"relationship","subcategory":"conflict","intensity":4,
   "text":"¿Qué necesitas que pase después de un conflicto para sentir que se resolvió de verdad?",
   "options":opts("un abrazo o contacto físico","hablar de lo que pasó con calma","que el otro reconozca su parte","retomar el ritmo normal")},
  {"type":"multiple_choice","category":"relationship","subcategory":"trust","intensity":4,
   "text":"¿Cuándo sientes que alguien cumplió tu confianza de verdad?",
   "options":opts("cuando hizo lo que prometió sin recordatorio","cuando me defendió sin que yo lo supiera","cuando cuidó algo que le conté","cuando estuvo aunque no tenía que estar")},
  {"type":"free_text","category":"relationship","subcategory":"boundaries","intensity":3,
   "text":"¿Qué límite tuyo crees que la mayoría de la gente no entiende a primera vista?",
   "options":None},

  # ─── fun-challenges ───
  {"type":"multiple_choice","category":"fun-challenges","subcategory":"dares","intensity":3,
   "text":"¿Qué tipo de reto te tienta más cuando estás en confianza?",
   "options":opts("hacer algo ridículo","decir algo que normalmente no digo","proponer algo loco","aceptar lo que el otro proponga sin preguntar")},
  {"type":"hybrid","category":"fun-challenges","subcategory":"missions","intensity":2,
   "text":"¿Qué misión de pareja te gustaría cumplir antes de que acabe el año?",
   "options":opts("ir a algún lugar que ninguno haya estado","cocinar algo juntos que nunca intentaron","hacer algo que da un poco de vergüenza en público","crear una tradición nueva")},
  {"type":"free_text","category":"fun-challenges","subcategory":"roleplay","intensity":4,
   "text":"¿Qué personaje o situación de roleplay te daría más curiosidad probar con tu pareja?",
   "options":None},
  {"type":"multiple_choice","category":"fun-challenges","subcategory":"dares","intensity":3,
   "text":"¿Qué condición te hace más difícil rechazar un reto?",
   "options":opts("que lo proponga alguien que me importa","que me digan que no me atrevo","que sea algo que siempre quise hacer","que el ambiente ya sea de esa energía")},
  {"type":"hybrid","category":"fun-challenges","subcategory":"chaos","intensity":3,
   "text":"¿Qué tipo de plan caótico disfrutas más con la persona que amas?",
   "options":opts("salir sin destino","cambiar planes en el último momento","mezclar grupos de amigos","hacer algo que normalmente negarían en público")},
  {"type":"free_text","category":"fun-challenges","subcategory":"missions","intensity":2,
   "text":"¿Qué pequeña misión le propondrías a tu pareja para conectar más esta semana?",
   "options":None},

  # ─── preferences ───
  {"type":"multiple_choice","category":"preferences","subcategory":"dates","intensity":1,
   "text":"¿Qué tipo de cita te recarga más?",
   "options":opts("una con mucho movimiento y planes","una en casa con buena peli","una con algo nuevo que no hayan probado","una en la que no haya agenda fija")},
  {"type":"hybrid","category":"preferences","subcategory":"food","intensity":1,
   "text":"¿Qué comida o bebida sientes que dice algo de ti como persona?",
   "options":opts("algo casero y sencillo","algo atrevido o inusual","algo de toda la vida","algo que varía según el humor")},
  {"type":"free_text","category":"preferences","subcategory":"lifestyle","intensity":2,
   "text":"¿Qué estilo de vida disfrutas que sea difícil de explicar en una sola palabra?",
   "options":None},
  {"type":"multiple_choice","category":"preferences","subcategory":"gifts","intensity":2,
   "text":"¿Qué tipo de regalo te impacta más emocionalmente?",
   "options":opts("uno que demuestre que me escucharon","uno que no me esperaba para nada","uno que implica tiempo y esfuerzo","una experiencia compartida")},
  {"type":"hybrid","category":"preferences","subcategory":"dates","intensity":2,
   "text":"¿Qué elemento convierte una cita ordinaria en un recuerdo que quieres contar?",
   "options":opts("que nos riéramos juntos de algo","que pasara algo inesperado","que termináramos en un lugar diferente al planeado","que el otro reaccionara diferente a lo que anticipé")},
  {"type":"multiple_choice","category":"preferences","subcategory":"lifestyle","intensity":2,
   "text":"¿Qué aspecto de tu rutina diaria te gustaría compartir con tu pareja?",
   "options":opts("el café o desayuno","el ejercicio","el tiempo libre antes de dormir","el momento de desconectar del trabajo")},

  # ─── scenarios ───
  {"type":"multiple_choice","category":"scenarios","subcategory":"dream-date","intensity":2,
   "text":"¿Cómo sería tu cita perfecta si no hubiera límites de presupuesto ni logística?",
   "options":opts("algo en la naturaleza","explorar una ciudad nueva","un plan privado sin gente alrededor","una experiencia gastronómica única")},
  {"type":"hybrid","category":"scenarios","subcategory":"weekend-plan","intensity":1,
   "text":"¿Qué fin de semana ideal imaginas con tu pareja?",
   "options":opts("pura casa y descanso","salidas y planes variados","viaje corto","mezcla de todo según el humor")},
  {"type":"free_text","category":"scenarios","subcategory":"vacation-mode","intensity":2,
   "text":"¿Cómo te imaginas unas vacaciones perfectas con alguien que te importa mucho?",
   "options":None},
  {"type":"multiple_choice","category":"scenarios","subcategory":"home-vs-out","intensity":1,
   "text":"¿Qué prefieres cuando quieres conectar con tu pareja?",
   "options":opts("una noche en casa sin planes","salir a algún lugar diferente","algo espontáneo según el mood","mezcla de ambos en el mismo día")},
  {"type":"hybrid","category":"scenarios","subcategory":"dream-date","intensity":2,
   "text":"¿Qué detalle haría que una cita especial se sintiera realmente tuya?",
   "options":opts("que incluya algo que me encanta","que lo hayan planeado pensando en mí","que no lo hayamos hecho antes","que el ambiente sea exactamente lo que me gusta")},
  {"type":"multiple_choice","category":"scenarios","subcategory":"vacation-mode","intensity":2,
   "text":"¿Qué tipo de vacaciones en pareja te atraen más?",
   "options":opts("playa sin mucho plan","montaña o naturaleza activa","ciudad nueva llena de cosas por descubrir","casa rural sin salir mucho")},

  # ─── hot-takes ───
  {"type":"multiple_choice","category":"hot-takes","subcategory":"opinions","intensity":3,
   "text":"¿Cuál de estas ideas sobre las relaciones compartes más?",
   "options":opts("los celos son siempre una señal de inseguridad","el amor no alcanza si no hay compatibilidad","una pareja no necesita compartir todos los valores","hablar demasiado puede destruir la magia")},
  {"type":"hybrid","category":"hot-takes","subcategory":"debates","intensity":3,
   "text":"¿Qué debate clásico de parejas te parece más irresoluble?",
   "options":opts("¿se puede ser amigo de un ex?","¿el amor se construye o se siente?","¿las parejas necesitan el mismo nivel de intensidad emocional?","¿el tiempo cura cualquier herida en una relación?")},
  {"type":"free_text","category":"hot-takes","subcategory":"controversial","intensity":4,
   "text":"¿Cuál es tu opinión más controversial sobre el amor que no sueles decir en voz alta?",
   "options":None},
  {"type":"multiple_choice","category":"hot-takes","subcategory":"red-flags","intensity":4,
   "text":"¿Cuál de estas señales te haría frenar en una relación que en todo lo demás va bien?",
   "options":opts("que evite hablar del futuro","que actúe raro con sus amigos cuando estoy presente","que no muestre interés en mis cosas","que compare constantemente")},
  {"type":"hybrid","category":"hot-takes","subcategory":"opinions","intensity":3,
   "text":"¿Con qué frase sobre el amor estarías más de acuerdo aunque suene incómoda?",
   "options":opts("el amor perfecto no existe","querer y poder estar juntos son cosas distintas","las relaciones más honestas siempre tienen conflicto","elegir a alguien todos los días es más real que el enamoramiento")},
  {"type":"free_text","category":"hot-takes","subcategory":"controversial","intensity":4,
   "text":"¿Qué creencia sobre las relaciones tenías antes que ahora te parece completamente equivocada?",
   "options":None},

  # ─── fantasy ───
  {"type":"multiple_choice","category":"fantasy","subcategory":"secret-wishes","intensity":3,
   "text":"¿Qué condición necesitas para animarte a contar un deseo que nunca has dicho?",
   "options":opts("confiar completamente en la persona","saber que no me van a juzgar","que la otra persona comparta primero","que el momento se sienta adecuado")},
  {"type":"hybrid","category":"fantasy","subcategory":"alternate-universe","intensity":2,
   "text":"En un universo donde no existiera el miedo al rechazo, ¿qué harías diferente en el amor?",
   "options":opts("decir lo que siento antes","proponer planes más atrevidos","mostrar mis deseos sin filtro","conectar más rápido con las personas")},
  {"type":"free_text","category":"fantasy","subcategory":"power-dynamics","intensity":4,
   "text":"¿Qué aspecto de las dinámicas de poder entre parejas te genera más curiosidad aunque nunca lo hayas explorado?",
   "options":None},
  {"type":"multiple_choice","category":"fantasy","subcategory":"what-if","intensity":3,
   "text":"¿Qué 'y si...' de tu vida romántica te genera más morbo imaginar?",
   "options":opts("y si hubiera elegido diferente en un momento clave","y si no existieran los celos en mi relación","y si pudiera ser completamente transparente","y si probara algo que nunca me atreví")},
  {"type":"hybrid","category":"fantasy","subcategory":"secret-wishes","intensity":4,
   "text":"¿Qué hace que un deseo guardado valga más cuando finalmente lo cuentas?",
   "options":opts("que la otra persona lo reciba sin juzgar","que se haga realidad","que te sorprendan sabiéndolo","que abra algo nuevo entre los dos")},
  {"type":"multiple_choice","category":"fantasy","subcategory":"power-dynamics","intensity":4,
   "text":"¿Qué tipo de dinámica de control te resulta más interesante imaginar entre dos personas que se confían?",
   "options":opts("ceder el control completamente","tomarlo con confianza mutua","jugar con roles sin perder la conexión","definir juntos las reglas antes")},
]

# ─── VALIDACIÓN ───
VALID_TYPES = {"multiple_choice","hybrid","free_text"}
errors = []
texts_seen = set()
cats_seen = set()

for i, q in enumerate(CANDIDATES):
    n = i+1
    # type
    if q["type"] not in VALID_TYPES:
        errors.append(f"#{n}: type inválido '{q['type']}'")
    # category/subcategory
    if q["category"] not in TAXONOMY:
        errors.append(f"#{n}: category inválida '{q['category']}'")
    elif q["subcategory"] not in TAXONOMY[q["category"]]:
        errors.append(f"#{n}: subcategory inválida '{q['subcategory']}' para '{q['category']}'")
    else:
        cats_seen.add(q["category"])
    # intensity
    if not (1 <= q["intensity"] <= 5):
        errors.append(f"#{n}: intensity fuera de rango '{q['intensity']}'")
    # text
    if not q["text"] or len(q["text"]) > 500:
        errors.append(f"#{n}: text vacío o >500 chars")
    # options mechanic
    if q["type"] == "free_text" and q["options"] is not None:
        errors.append(f"#{n}: free_text debe tener options=null")
    if q["type"] in ("multiple_choice","hybrid"):
        if q["options"] is None or len(q["options"]) < 2:
            errors.append(f"#{n}: {q['type']} necesita ≥2 opciones")
    # dedup por texto normalizado
    norm = q["text"].strip().lower()
    if norm in texts_seen:
        errors.append(f"#{n}: texto duplicado '{q['text'][:60]}...'")
    texts_seen.add(norm)

# Verificar todas las categorías presentes
missing_cats = set(TAXONOMY.keys()) - cats_seen
if missing_cats:
    errors.append(f"Categorías faltantes: {missing_cats}")

print(f"Total candidatos: {len(CANDIDATES)}")
print(f"Categorías cubiertas: {sorted(cats_seen)}")
print(f"Errores de validación: {len(errors)}")
for e in errors:
    print(f"  ERROR: {e}")

if not errors and len(CANDIDATES) == 60:
    print("\n✓ VALIDACIÓN PASADA — 60 preguntas válidas")
    with open("/home/user/juego/preguntas_candidatas.json","w",encoding="utf-8") as f:
        json.dump(CANDIDATES, f, ensure_ascii=False, indent=2)
    with open("/home/user/juego/preguntas_validas.json","w",encoding="utf-8") as f:
        json.dump(CANDIDATES, f, ensure_ascii=False, indent=2)
    with open("/home/user/juego/preguntas_finales.json","w",encoding="utf-8") as f:
        json.dump(CANDIDATES, f, ensure_ascii=False, indent=2)
    with open("/home/user/juego/preguntas_existentes.json","w",encoding="utf-8") as f:
        json.dump([], f)
    print("Archivos guardados: preguntas_candidatas.json, preguntas_validas.json, preguntas_finales.json")
else:
    print("\n✗ VALIDACIÓN FALLIDA")
