# QA Resultados — Generación Diaria 2026-06-10

## Resumen
| Métrica | Resultado |
|---------|-----------|
| Candidatos generados | 60 |
| Válidos tras QA | 60 |
| Rechazados | 0 |
| Insertados en DB | 60 |
| Verificación final | ✓ PASS |

## Cobertura de categorías (10/10)
| Categoría | Subcategorías cubiertas | Preguntas |
|-----------|------------------------|-----------|
| icebreakers | quick-picks, first-impressions, daily-habits, would-you-rather | 6 |
| romantic | sweet-moments, memories, future-together, love-language | 6 |
| sexy-questions | light, flirty, spicy, savage | 6 |
| deep-talk | values, fears, dreams, identity | 6 |
| relationship | communication, trust, boundaries, conflict | 6 |
| fun-challenges | dares, missions, roleplay, chaos | 6 |
| preferences | dates, food, lifestyle, gifts | 6 |
| scenarios | dream-date, weekend-plan, vacation-mode, home-vs-out | 6 |
| hot-takes | opinions, debates, controversial, red-flags | 6 |
| fantasy | secret-wishes, alternate-universe, power-dynamics, what-if | 6 |

## Distribución de tipos
| Tipo | Cantidad |
|------|----------|
| multiple_choice | 27 |
| hybrid | 20 |
| free_text | 13 |

## Distribución de intensidad
| Intensidad | Cantidad |
|------------|----------|
| 1 | 9 |
| 2 | 18 |
| 3 | 18 |
| 4 | 13 |
| 5 | 2 |

## Validaciones aplicadas
- [x] type válido (multiple_choice / hybrid / free_text)
- [x] category/subcategory válidas según question-taxonomy.ts
- [x] intensity entre 1 y 5
- [x] text no vacío y ≤ 500 caracteres
- [x] free_text → options=null
- [x] multiple_choice/hybrid → ≥2 opciones con id y text
- [x] Anti-duplicado contra corpus existente (80 únicas en supabase-questions.json)
- [x] Anti-duplicado entre candidatos (textos normalizados únicos)

## Anti-duplicado semántico
Categorías completamente nuevas (sin preguntas previas): romantic, sexy-questions, fun-challenges, preferences, scenarios, hot-takes → sin riesgo de duplicado.
Categorías existentes (icebreakers, deep-talk, relationship, fantasy): textos diseñados con enfoques distintos a los 80 existentes.
