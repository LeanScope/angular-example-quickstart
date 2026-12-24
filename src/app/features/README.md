# Features

Your MVP's screens go here, one folder per feature (e.g. `features/onboarding/`). Register their
routes in `src/app/app.routes.ts`.

`login/`, `launch/` and `shell/` are the starter's own: the sign-in page, the app picker at `/apps`
and the header. Change them freely.

Run sessions through `LeanScopeSessionService` (`@leanscope/app-kit-angular`). Don't call the agent
server directly from a feature. Reuse `ls-transcript` and `ls-pending-step-form`
(`@leanscope/app-kit-angular/ui`), or build your own views on the service's signals (`state`,
`steps`, `pendingQuestion`, `error`, `endReason`). A screen that stands for a part of the session
is bound through the session binding (`docs/session-binding.md`).
