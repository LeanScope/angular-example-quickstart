# Release notes

## 0.5.0 — 2026-12-28

- **`/?variant=token` opens the page that joins a running session**, `/?variant=login` the login
  (unless the user is signed in already). An app resource in LeanScope can set `variant` (agent
  server 0.220.0): its tile then starts with that page, not with the session of the launch.
- The links to that page lead to `/?variant=token`, so reloading it works on a web host that serves
  only `/`. `/connect` still works.
- The starter installs `@leanscope/app-kit-angular` and `@leanscope/app-kit-utils` 1.0.0-rc.8.

## 0.4.1 — 2026-12-28

- **Nothing here is made for Netlify any more.** `netlify.toml` is gone, and so is `APP_BASE_PATH`
  (building for a path on a shared domain). The build still puts the starter into `dist/site`, for any
  static host; `docs/hosting-apps.md` says what the host has to do.
- The starter installs `@leanscope/app-kit-angular` and `@leanscope/app-kit-utils` 1.0.0-rc.7.

## 0.4.0 — 2026-12-28

- **Connect to a running session at `/connect`.** A masked field takes the token, or the whole
  address, of a session that is already running; no login is needed. The token never gets onto the
  app's address. The login page and `/apps` link to it. The page is `SessionConnectPage` of
  `@leanscope/app-kit-angular/ui`; the route's `data` sets its language to the starter's English.
- `?sessionToken=…` works as before.
- The starter installs `@leanscope/app-kit-angular` and `@leanscope/app-kit-utils` 1.0.0-rc.6.

## 0.3.5 — 2026-12-25

- The starter installs `@leanscope/app-kit-angular` and `@leanscope/app-kit-utils` 1.0.0-rc.5.
  New for an app built on it: `ls-chat-answer-card` and `ls-chat-thinking-card` in
  `@leanscope/app-kit-angular/chat`. No change in the starter itself.

## 0.3.4 — 2026-12-25

- The starter installs `@leanscope/app-kit-angular` and `@leanscope/app-kit-utils` 1.0.0-rc.4:
  `ls-chat-composer` can show what a question refers to and take a drop. No change in the
  starter itself.

## 0.3.3 — 2026-12-25

- The starter installs `@leanscope/app-kit-angular` and `@leanscope/app-kit-utils` 1.0.0-rc.3.
  New for an app built on it: `@leanscope/app-kit-angular/chat` (`ls-chat-composer`,
  `ls-chat-examples`, `ls-chat-examples-drawer`) for a screen that asks a session questions, and
  `ds-loading-line` in the design system. The starter itself does not use them yet.

## 0.3.2 — 2026-12-25

- **The build scripts come from a package.** The copies in `scripts/` (`run-ng`, `sync-env`,
  `check-brand`, `check-token`, `update-plugin`) are gone; the app installs
  `@leanscope/app-kit-utils` and its npm scripts call the commands `leanscope-ng`,
  `leanscope-env`, `leanscope-check-brand`, `leanscope-check-token` and
  `leanscope-update-plugin`. `npm start`, `npm run build`, `npm test` and
  `npm run connect:claude` work as before. To see which names `.env` sets, run
  `npx leanscope-env` (names only, never values).
- The app installs `@leanscope/app-kit-angular` 1.0.0-rc.2 (no change in the library itself).

## 0.3.1 — 2026-12-24

- The starter installs `@leanscope/app-kit-angular` 1.0.0-rc.1: session lifetime and failure
  cause, the session MCP gateway, the session LED and the brand's chart theme are available. A
  session whose event stream closes without the server announcing the end now ends as
  `connection-closed` instead of `terminal`.

## 0.3.0 — 2026-12-24

The starter catches up with the apps built on it, and its generic code is now a library it
installs. The repository is renamed from `leanscope-agent-kit-angular-quickstart` to
`angular-example-quickstart` (GitHub redirects the old address).

- **The library `@leanscope/app-kit-angular`** (1.0.0-rc.0, from
  [leanscope-app-kit](https://github.com/LeanScope/leanscope-app-kit)) replaces
  `src/app/leanscope/`. It holds the session service, the login, the launch
  of app resources, the session binding, the generic UI (`ls-pending-step-form`,
  `ls-transcript`, `ls-support-widget`, `ls-sync-notice`, `[lsArea]`) and a brandable design
  system with its tokens. Until it is on npm, `package.json` installs it from the file of its
  GitHub release.
- **No secret in the app any more.** The user signs in with their LeanScope account, and the
  agent server runs the session on its own keys. The access token and the LLM keys in `.env` are
  now only for your coding agent's MCP servers. **Existing forks:** `.env` needs
  `LEANSCOPE_SUPABASE_URL`, `LEANSCOPE_SUPABASE_ANON_KEY` and `LEANSCOPE_REPOSITORY_ID`
  (see `.env.example`).
- **The app is a Custom Agentic Session App.** LeanScope classic opens it with an app address
  (`?repo&app&choreo&sessionToken`); opened directly, it lists the app resources the user reaches
  at `/apps`. Contract: `docs/apps-contract.md`.
- **The session binding**: screens follow the session and move it, through areas and slots
  (`docs/session-binding.md`).
- **Brand packs** under `public/brands/` (`default`, `centigrade`), picked with `APP_BRAND`;
  `npm test` checks that feature code takes colours and fonts from the tokens.
- **Deploy as a static site**: `npm run build` lays the app out in `dist/site`, for the root of
  its own (sub)domain or, with `APP_BASE_PATH`, for a path (`docs/hosting-apps.md`,
  `netlify.toml`).
- The session page is now the start page `/` (inside the app shell); `/setup` says what is
  missing in the configuration.

## 0.2.2 — 2026-11-13

- **The app opens from LeanScope Classic.** When the agent server's `run-choreo` plugin opens
  the app at the theme's `uiBaseUrl` (e.g. `http://localhost:4200/`) with `?sessionToken=…`, the
  app goes to `/session` and follows the session the plugin created instead of creating its own.
  The new `LeanScopeSessionService.attach(sessionToken)` needs no access token, choreo guid or LLM
  key. An unknown or ended session now shows an error.

## 0.2.1 — 2026-11-11

- **`npm run update:plugin` works for every coding agent, not only Claude Code.** It finds each
  client that has the Agent Kit plugin and updates it: Claude Code through its CLI, GitHub Copilot
  in VS Code and Cursor by pulling their plugin clone. For Copilot CLI and Codex it prints the
  command to run. `npm run update:plugin -- --clients vscode` limits it to one client.

## 0.2.0 — 2026-11-01

- **Google Gemini keys work.** Set `LEANSCOPE_GOOGLE_API_KEY` in `.env` to run choreos on Gemini.
  The app sends it to the agent server as the `google` key and counts it as an LLM key on the home
  page. `npm run connect:claude` also stores it in the Agent Kit plugin (needs plugin 0.6.0+).
- **The Agent Kit plugin stays up to date.** `.claude/settings.json` sets `autoUpdate: true` on
  the `leanscope` marketplace, so Claude Code pulls new plugin versions on startup. To pull one
  right away, run the new `npm run update:plugin`.
  - **Existing forks:** run `npm run update:plugin` once, then `npm run connect:claude`, and start
    a new Claude Code session.

## 0.1.2 — 2026-10-31

- **The choreo guid moved to `.env`.** Set `LEANSCOPE_CHOREO_SCENARIO_GUID` in `.env` instead of
  `choreoScenarioGuid` in `src/environments/environment.ts`, so your choreo stays local and isn't
  committed. `npm start` and `npm run build` pass it in with the secrets.
  - **Update your `.env`:** add `LEANSCOPE_CHOREO_SCENARIO_GUID=<your choreo's _guid>`. Until then
    the home page lists it as missing.

## 0.1.1 — 2026-10-30

- **The question is no longer shown twice.** The answer form shows only the input; the question is
  the persona's last message in the conversation above it.
- **Your answers read as text.** The conversation unwraps the server's answer envelope
  (`kind` / `schema` / `data`) and shows just what you wrote; a picked choice shows its label.

## 0.1.0 — 2026-10-30

The first version of the template: fork it to build an Angular MVP on a LeanScope choreo.

- **Angular 22 app that runs a choreo.** `LeanScopeSessionService` creates a session on the
  LeanScope Agent Server, follows its event stream and answers its questions; the state is exposed
  as signals. The session page shows the conversation (`ls-transcript`) and a form for each
  question, built from the question's JSON Schema (`ls-pending-step-form`). The home page lists
  what's still missing in the setup.
- **The LeanScope Agent Kit is enabled for Claude Code.** `.claude/settings.json` enables
  `leanscope-agent-kit@leanscope`. Claude Code offers to install it when a session starts in the
  project, with its skills and the three LeanScope MCP servers.
- **A guided workflow for coding agents.** `AGENTS.md` (imported by `CLAUDE.md`) takes the agent
  from connecting to the first MVP screens: pick or model a choreo, test-run it, propose screens,
  build them under `src/app/features/`.
- **One place for your secrets: `.env`.** Copy `.env.example` to `.env` and fill it in; it uses
  the same names as the Agent Kit. `npm start` and `npm run build` hand the values to the app at
  build time. Saving `.env` while `npm start` runs restarts the dev server with the new values.
  `npm run connect:claude` stores the same values in the Agent Kit plugin's settings (OS keychain)
  for the MCP servers. No script ever prints a value.
  - **Development only:** the token and keys end up in the browser bundle. Don't deploy this setup.
- **Works with older Node too.** If the active Node.js is too old for Angular 22, the npm scripts
  use the newest suitable version installed with nvm.
- **CI** runs the tests and the build on every push and pull request, without secrets.
