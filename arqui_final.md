# Arquitectura Actual

Documento alineado al código y SQL vigentes del proyecto.

## Resumen

La app es un juego para parejas con 3 fases:

1. Cada persona responde sus preferencias.
2. Cada persona adivina la respuesta de la otra.
3. Se revela el resultado y se compara.

La lógica crítica vive en Supabase:

- selección de preguntas por sesión
- transición de fases
- RLS
- scoring
- no repetición de preguntas por pareja

## Stack

- Frontend: React + Vite
- Hosting: Cloudflare Pages
- Backend: Supabase
- DB: PostgreSQL + RLS + funciones + triggers
- Importación: SheetJS en cliente

## Modelo de datos

### `questions`

Cada pregunta tiene:

- `question_id`: clave de idempotencia para importación
- `couple_id`: `NULL` para global, valor para preguntas privadas de pareja
- `type`: `multiple_choice | hybrid | free_text`
- `category`: familia principal
- `subcategory`: subfamilia dentro de la categoría
- `intensity`
- `text`
- `options`
- `is_active`

Notas:

- El modelo actual ya no usa `light/flirty/spicy/savage` como `category` global.
- Esos valores quedaron como `subcategory` dentro de `category = sexy-questions`.

### `game_sessions`

Cada sesión guarda:

- `couple_id`
- `category`
- `status`
- `created_by`
- `created_at`
- `completed_at`

La `category` se elige antes de crear la sesión y define el pool de preguntas de esa partida.

### `session_questions`

Relaciona una sesión con sus 10 preguntas:

- `session_id`
- `question_id`
- `position`

Se usa también como historial para evitar repeticiones futuras.

### `user_session_state`

Guarda el progreso individual por usuario:

- `phase1_completed`
- `phase2_completed`
- `reveal_position`

## Taxonomía de preguntas

La taxonomía fuente de verdad está en `app/src/shared/catalog/question-taxonomy.ts`.

Ejemplos de categorías:

- `icebreakers`
- `romantic`
- `sexy-questions`
- `deep-talk`
- `relationship`
- `fun-challenges`
- `preferences`
- `scenarios`
- `hot-takes`
- `fantasy`

Cada categoría tiene varias `subcategory`.

## Creación de sesión

La sesión ya no se crea “a ciegas”. El flujo actual es:

1. La pareja elige una `category`.
2. El frontend llama `fn_create_session(p_couple_id, p_category)`.
3. La función valida:
   - que el caller pertenezca a la pareja
   - que la pareja tenga exactamente 2 miembros
   - que exista una categoría válida
   - que haya al menos 10 preguntas activas sin repetir para esa pareja en esa categoría
4. La función crea:
   - fila en `game_sessions`
   - 10 filas en `session_questions`
   - 2 filas en `user_session_state`

## Regla de no repetición

No se agregaron tablas nuevas para esto.

La regla usa el historial existente:

- `session_questions`
- `game_sessions`

Una pregunta queda fuera del pool si:

- ya apareció en `session_questions`
- de una sesión de esa misma pareja
- cuyo `status = 'completed'`

Eso implica:

- la pareja no repite preguntas ya jugadas por completo
- una sesión interrumpida o no completada no “quema” preguntas

## Pool de preguntas

El pool de una sesión se arma con:

- preguntas globales activas de la categoría elegida
- preguntas privadas activas de la pareja en esa categoría

Y se excluyen:

- preguntas ya usadas por esa pareja en sesiones `completed`

Si quedan menos de 10, la función falla con `insufficient_questions_pool`.

## Importación Excel

La hoja `Preguntas` usa:

- `question_id`
- `is_example`
- `type`
- `category`
- `subcategory`
- `intensity`
- `text`
- `option_1`
- `option_2`
- `option_3`
- `option_4`

Reglas actuales:

- `is_example = true` se ignora
- `category + subcategory` deben existir en la taxonomía
- `question_id` evita duplicados por scope
- `free_text` no requiere opciones

## RLS

Principios:

- Las preguntas globales activas son legibles por todos los usuarios autenticados.
- Las preguntas privadas solo las ven miembros de la pareja.
- `game_sessions`, `session_questions` y `user_session_state` solo son visibles para miembros de la pareja.
- `answers` y `predictions` del partner solo se revelan en `phase3` o `completed`.
- Las inserciones críticas van por funciones `SECURITY DEFINER`, no por insert directo.

## Realtime

Realtime se usa solo para:

- cambios de `game_sessions.status`
- cambios de `user_session_state`

No se suscriben `answers` ni `predictions` para evitar exposición prematura.

## SQL vigente

Archivos relevantes:

- `sql/01_tables.sql`
- `sql/03b_functions_sessions.sql`
- `sql/functions/03_fn_create_session.sql`
- `sql/06_migrate_questions_taxonomy.sql`
- `sql/07_add_session_category.sql`
- `sql/00_apply_all.sql`

Uso correcto:

- Base nueva: `00_apply_all.sql`
- Base ya existente con modelo viejo: correr migraciones incrementales

## Estado funcional actual

El sistema ya soporta:

- taxonomía `category + subcategory`
- importación Excel con taxonomía
- selección de categoría antes de iniciar sesión
- persistencia de la categoría elegida en `game_sessions`
- exclusión de preguntas repetidas por pareja en sesiones completadas
- build y deploy por Cloudflare hook

## Próximos pasos sugeridos

- panel para ver cuántas preguntas quedan disponibles por categoría y pareja
- filtros por `subcategory` además de `category`
- edición de preguntas existentes
- analytics por categoría
