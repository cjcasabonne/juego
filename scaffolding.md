# Estructura

```text
/app/src
  /auth
    /components
      AuthGuard.tsx
    /hooks
      useAuthSession.ts
    /pages
      AuthCallbackPage.tsx
      LoginPage.tsx
    /services
      auth.service.ts
  /content
    /pages
      CategoriesPage.tsx
  /couples
    /components
      CoupleCard.tsx
      InviteCodeBox.tsx
    /hooks
      useCouples.ts
      useCreateCouple.ts
      useJoinCouple.ts
    /pages
      CouplesPage.tsx
      CreateCouplePage.tsx
      JoinCouplePage.tsx
    /services
      couple-members.service.ts
      couples.service.ts
  /game
    /phase1
      /components
        AnswerQuestionCard.tsx
        PhaseProgress.tsx
      /hooks
        usePhase1Answers.ts
        usePhase1Progress.ts
      /pages
        Phase1Page.tsx
      /services
        answers.service.ts
    /phase2
      /components
        PhaseProgress.tsx
        PredictionQuestionCard.tsx
      /hooks
        usePhase2Predictions.ts
        usePhase2Progress.ts
      /pages
        Phase2Page.tsx
      /services
        predictions.service.ts
    /phase3
      /components
        RevealCard.tsx
        RevealControls.tsx
      /hooks
        useRevealFeed.ts
        useRevealState.ts
      /pages
        Phase3Page.tsx
      /services
        free-text-validations.service.ts
        reveal.service.ts
  /import
    /components
      ImportDropzone.tsx
      ImportSummary.tsx
    /hooks
      useExcelImport.ts
    /pages
      ImportQuestionsPage.tsx
    /parsers
      excel.parser.ts
    /services
      import-template.service.ts
      import.service.ts
    /validators
      import.validator.ts
  /lib
    realtime.ts
    supabase.ts
  /profiles
    /hooks
      useProfile.ts
    /services
      profiles.service.ts
  /questions
    /components
      QuestionForm.tsx
      QuestionsTable.tsx
    /hooks
      useCreateQuestion.ts
      useDisableQuestion.ts
      useQuestions.ts
    /pages
      NewQuestionPage.tsx
      QuestionsPage.tsx
    /services
      questions.service.ts
  /sessions
    /components
      ActiveSessionCard.tsx
      SessionStatusNotice.tsx
    /hooks
      useActiveSessions.ts
      useCreateSession.ts
      useSession.ts
      useSessionQuestions.ts
      useSessionRealtime.ts
      useSessionScore.ts
    /pages
      SessionRouterPage.tsx
      SessionSummaryPage.tsx
      SessionWaitingPage.tsx
    /services
      session-questions.service.ts
      sessions.service.ts
      summary.service.ts
      user-session-state.service.ts
  /shared
    /catalog
      question-taxonomy.ts
    /components
      Button.tsx
      EmptyState.tsx
      ErrorState.tsx
      Input.tsx
      LoadingState.tsx
      Modal.tsx
      PageShell.tsx
    /hooks
      useAsyncAction.ts
      useMountedRef.ts
    /types
      db.ts
      domain.ts
    /utils
      dates.ts
      errors.ts
      ids.ts
      questions.ts
      strings.ts
  App.tsx
  main.tsx
```

# Módulos

- `auth`: login, sesión y protección de rutas.
- `content`: visualización de la taxonomía actual de preguntas.
- `couples`: gestión de parejas y punto de entrada para iniciar sesiones.
- `questions`: CRUD mínimo de preguntas usando `category + subcategory`.
- `import`: descarga de plantilla, parseo Excel, validación e inserción batch.
- `sessions`: creación de sesión por categoría, sesiones activas, routing por fase y resumen.
- `game/phase1`: respuestas reales del jugador.
- `game/phase2`: predicción de respuestas del partner.
- `game/phase3`: reveal y validación de respuestas libres.
- `shared`: catálogo, UI base, helpers y tipos.

# Reglas de diseño

- Los servicios hablan con Supabase.
- Los hooks coordinan loading/error y consumen servicios.
- Las páginas consumen hooks.
- Los componentes no hacen queries directas.
- La taxonomía vive en `shared/catalog/question-taxonomy.ts`.

# Contratos actuales

- `questions`
  - `type`
  - `category`
  - `subcategory`
  - `intensity`
  - `text`
  - `options`
- `game_sessions`
  - `couple_id`
  - `category`
  - `status`
  - `completed_at`

# Flujo de sesión

1. Desde `CoupleCard.tsx`, la pareja elige una `category`.
2. `sessions.service.ts` llama `fn_create_session(coupleId, category)`.
3. La DB arma una sesión de 10 preguntas activas de esa categoría.
4. La DB excluye preguntas ya usadas por esa pareja en sesiones `completed`.
5. El frontend entra a `/session/:sessionId/phase1`.

# Importación Excel

La hoja `Preguntas` usa estas columnas:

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

Reglas:

- `is_example = true` se ignora.
- `category + subcategory` deben existir en la taxonomía.
- `question_id` mantiene idempotencia por scope.
- `free_text` no lleva opciones.

# Rutas frontend

- `/`
- `/login`
- `/auth/callback`
- `/couples`
- `/couples/new`
- `/couples/join`
- `/questions`
- `/questions/new`
- `/categories`
- `/import/questions`
- `/session/:sessionId`
- `/session/:sessionId/phase1`
- `/session/:sessionId/phase2`
- `/session/:sessionId/phase3`
- `/session/:sessionId/summary`

# Responsabilidades clave

- `question-taxonomy.ts`: fuente de verdad de categorías y subcategorías.
- `questions.service.ts`: CRUD de preguntas.
- `import-template.service.ts`: genera plantilla Excel actual.
- `import.validator.ts`: valida compatibilidad con taxonomía.
- `sessions.service.ts`: RPC `fn_create_session(coupleId, category)`.
- `session-questions.service.ts`: carga preguntas de una sesión.
- `errors.ts`: traduce errores funcionales de la DB.

# SQL relacionado

- `sql/06_migrate_questions_taxonomy.sql`
  - migra `questions` de `category` única a `category + subcategory`
- `sql/07_add_session_category.sql`
  - agrega `game_sessions.category`
  - actualiza `fn_create_session`
  - filtra por categoría
  - evita repetir preguntas ya jugadas por esa pareja
