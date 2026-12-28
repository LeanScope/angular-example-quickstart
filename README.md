# LeanScope App Kit – Quickstart for Angular Devs

Fork this repository to build a minimum viable Angular app on LeanScope. A coding agent with the
**LeanScope Agent Kit** helps you pick or model a choreo and build screens around it. The app runs
the choreo through the **LeanScope Agent Server**.

```
 While you build                              While the app runs
 ───────────────                              ──────────────────
 Coding agent (Claude Code, …)                This Angular app
   └─ LeanScope Agent Kit plugin                └─ @leanscope/app-kit-angular
        └─ LeanScope MCP Server                      └─ LeanScope Agent Server (REST + SSE)
             (models, test-runs and reads             (runs the choreo: AI personas
              your choreos)                            talk with your user)
```

A **choreo** is a LeanScope Scenario that the agent server plays out as a conversation between AI
personas and the user. Out of the box the app starts a session of one choreo, shows the
conversation and renders a form for each question. Your MVP screens go on top of that.

## What you need

- Node.js 22.22.3+, 24.15+ or 26+ (`nvm use` reads `.nvmrc`)
- A LeanScope account that is a member of the repository your choreos live in. The app's users
  sign in with theirs; the agent server then runs the session on its own LLM keys.
- For your coding agent only: a LeanScope **personal team-repos access token**
  (https://app.leanscope.ai/ → your avatar, top-right) and an LLM key for its test runs. They
  never reach the app.
- A coding agent. Claude Code is set up already; other clients are covered below.

## Get started

1. **Create your copy:** click **Use this template** on GitHub (or fork), then clone it.
2. **Install:** `npm install`
3. **Fill in `.env`.** Copy `.env.example` to `.env` and fill it in yourself, not through the
   agent. `.env` is gitignored. It has two parts:
   - the app's settings (repository id, login URL and anon key, choreo guids). None is a secret.
     Leave `LEANSCOPE_CHOREO_SCENARIO_GUID` empty for now: your agent tells you its value in
     step 5.
   - secrets for your coding agent's MCP servers (token, LLM keys). They never reach the app.
4. **Connect your coding agent.** Open the folder in Claude Code (CLI or the VS Code extension).
   `.claude/settings.json` enables the Agent Kit plugin and keeps it up to date: Claude Code pulls
   new versions on startup. To pull one right away, run `npm run update:plugin`.
   - Accept the plugin install when the session starts. (If it asks for the token, you can leave
     the fields empty: the next step fills them.)
   - Run `npm run connect:claude`. It stores the values from `.env` in the plugin's settings (your
     OS keychain) without printing them. Run it again whenever you change `.env`.
   - Start a new session. `/mcp` should now list `leanscope-admin`, `leanscope-graphql` and
     `leanscope-agents`, all connected.
5. **Ask your agent:**
   > Set up LeanScope in this project and help me build an MVP for my choreo.

   It follows [AGENTS.md](AGENTS.md):
   1. connect
   2. pick or model a choreo, and tell you its guid for `LEANSCOPE_CHOREO_SCENARIO_GUID` in `.env`
   3. test-run it
   4. propose screens
   5. build them
6. **Run:** `npm start`, then open http://localhost:4200, sign in with your LeanScope account
   and click **Start session**. Saving `.env`
   while it runs restarts the dev server with the new values.

## Project layout

```
.env.example                   names of the app's settings (and of your coding agent's
                               secrets); copy to .env (gitignored) and fill in
netlify.toml                   deploy on Netlify: build, routing, secrets-scan exemptions
.claude/settings.json          enables the LeanScope Agent Kit plugin for Claude Code
AGENTS.md, CLAUDE.md           instructions and workflow for coding agents
src/environments/
  environment.ts               agent server URL, locale (committed); the settings from .env
                               are added at build time
node_modules/@leanscope/
  app-kit-angular/             the library the app is built on (its own repository:
                               github.com/LeanScope/leanscope-app-kit):
                               session, login, launch, app address       (main entry point)
                               session binding: areas and slots          (/binding)
                               <ls-pending-step-form>, <ls-transcript>,
                               <ls-support-widget>, [lsArea]             (/ui)
                               ds-button, ds-icon, …, BrandService        (/design-system)
public/brands/                 brand packs: default, centigrade (an OEM example)
docs/                          the apps contract, hosting, the session binding
src/app/features/
  login/, launch/, shell/        sign-in, the app picker at /apps, the header
src/app/pages/                 the setup page and the generic session page
src/app/features/<feature>/    your MVP's screens
```

## Use the session in your own screens

```ts
import { LeanScopeSessionService } from '@leanscope/app-kit-angular';

@Component({ /* … */ })
export class OnboardingPage {
  protected readonly session = inject(LeanScopeSessionService);

  // session.state()            'idle' | 'connecting' | 'waiting' | 'working' | 'asking' | 'ended' | 'error'
  // session.steps()            the conversation so far
  // session.pendingQuestion()  what the session asks right now (question text + JSON Schema)
  // session.error(), session.endReason()

  start() { return this.session.start({ initialInput: { company: 'ACME' } }); }
  answer(value: Record<string, unknown>) { return this.session.submit(value); }
}
```

### Screens that follow the session

When a screen stands for a part of the session (a tab for a task of a hub choreo, a picked item
for one of its answers), don't answer the session from the control. Declare the binding once and
let it keep both sides together:

```ts
providers: [
  provideSessionBinding({
    areas: { browse: 'pick-order', support: 'ask-support' },   // area → a choreo's customId
    slots: { order: { key: 'selectedOrder', askedIn: 'browse' } },
  }),
]
```

```html
<button lsArea="support">Support</button>
<ls-sync-notice />
```

```ts
binding.screenArea();                     // the area to show
binding.slot('order').value();            // what the session holds
binding.slot('order').set(guid);          // takes the session there and hands it over
```

The session is the single source of truth: a move made in another channel (the support widget)
moves the screen too, and a click the session does not follow is reported, never dropped.
How it works and what the choreos must offer: [docs/session-binding.md](docs/session-binding.md).

`session.onFrame(frame => …)` passes on every SSE frame, including the ones the service doesn't
handle (`inventory`, `tool_activity`, `tts_audio`, …). The full API is in the
[Agent Server docs](https://dev.api.agents.leanscope.ai/api/v1/docs).

## Open the app from LeanScope Classic

### As a Custom Agentic Session App

LeanScope classic installs an app as an **app resource** in a repository (entry choreo, session
arguments such as `sessionScope = account` for one session per user) and shows one tile per app
resource. A click launches the session on the agent server and opens the app's theme's `uiBaseUrl` with
the app's address: `?repo=<id>&app=<app ref>&choreo=<running choreo ref>&sessionToken=…`. The
contract for classic is in
[docs/apps-contract.md](docs/apps-contract.md), and hosting under one customer domain is in
[docs/hosting-apps.md](docs/hosting-apps.md).

What the app does with it (`AppAddress`, `LeanScopeLaunch` and `AppLauncher` of
`@leanscope/app-kit-angular`):

- It takes `sessionToken` out of the address bar before the first navigation. The token stays in
  this tab's sessionStorage, bound to `repo/app`, so a reload still works.
- It probes `GET …/config` of that session (repository, choreo, `app: { _guid, title }`). A token
  whose session is gone (`404`/`410`) is forgotten and the app is launched again.
- Without a token, the address launches the app for the signed-in user
  (`POST /api/v1/apps/<app ref>/launch`, `overrides.choreo` from `choreo=`); with
  `sessionScope = account` that resumes the user's own session. `resetSession=1` starts over.
- It follows the session's `choreo` events (the hub's tasks) and `theme` events, and reads the
  repository only through the session's routes. See [docs/apps-contract.md](docs/apps-contract.md).

Opened directly, a deployed app (built without `LEANSCOPE_CHOREO_SCENARIO_GUID` and
`LEANSCOPE_REPOSITORY_ID`) asks for a login. `/apps` then lists every app resource the user reaches,
and picking one opens `?repo=<id>&app=<_guid>`, which launches it.

### With the token of a running session

`/connect` (linked on the login page and `/apps`) takes the token, or the whole address, of a
session that is already running, and joins it without a login. The token never gets onto the app's
address: it is kept in the tab's sessionStorage only. The page is `SessionConnectPage` of
`@leanscope/app-kit-angular/ui`.

### Through the `run-choreo` plugin

The agent server's `run-choreo` plugin can open this app instead of its own UI:

1. In LeanScope, set the theme's `uiBaseUrl` parameter to `http://localhost:4200/`.
2. Run `npm start`.
3. Run the choreo from LeanScope Classic.

The plugin creates the session itself and opens `http://localhost:4200/?sessionToken=<token>`.
The session page (`src/app/pages/session/`) then
calls `session.attach(token)` instead of `start()` and opens the session's start gate. Attaching
needs no login and no choreo guid: the session token authorizes every session route.
The agent server must be the one in `environment.leanscope.agentServerUrl`; any other server
answers "does not know this session".

## Scripts

| Command | What it does |
|---|---|
| `npm start` | Dev server on http://localhost:4200 |
| `npm test -- --watch=false` | Unit tests (Vitest) |
| `npm run build` | Production build into `dist/` |
| `npm run check:token` | Asks LeanScope whether your coding agent's token in `.env` is accepted and which repository it opens (never prints it) |
| `npm run connect:claude` | Stores your coding agent's secrets from `.env` in the Agent Kit plugin in Claude Code |
| `npm run update:plugin` | Pulls the newest Agent Kit plugin into every coding agent that has it: Claude Code, GitHub Copilot in VS Code, Cursor (Copilot CLI and Codex: prints the command). `-- --clients vscode` limits it to one |

## Login and deploy

The app holds no secret. Its user signs in with their LeanScope account
(`LeanScopeAuthService`, the route guard `authGuard`, the page under `src/app/features/login/`),
and the login is the Bearer of `POST /api/v1/sessions`. When LeanScope confirms that this user
reaches `LEANSCOPE_REPOSITORY_ID`, the agent server runs the session on its own LLM keys.
Someone who is not a member of the repository gets no session.

What is compiled into the JavaScript the browser loads (repository id, choreo guids, the login's
URL and anon key) is public by nature, so the app can be deployed as a static site.

- **Netlify:** `netlify.toml` has the build and the exemptions for Netlify's secrets scan. The
  build lays the app out in `dist/site` with its `_redirects`: at `/` for a (sub)domain of its
  own, or under `/<APP_BASE_PATH>/` when several apps share one domain (docs/hosting-apps.md). Only LeanScope may frame the app
  (`frame-ancestors`). Set the names from the first part of `.env.example` as environment
  variables of the site. Never set a token or an LLM key there.
- Every signed-in member of the repository spends the agent server's keys, not their own.
- A URL with `?sessionToken=…` opens without a login: that token alone authorizes its session.

## Other coding agents

The plugin setup above is for Claude Code. For other clients, run the Agent Kit's setup script:

```sh
npx -y github:leanscope/leanscope-agent-kit --clients vscode        # GitHub Copilot in VS Code
npx -y github:leanscope/leanscope-agent-kit --clients copilot-cli
npx -y github:leanscope/leanscope-agent-kit --clients codex
npx -y github:leanscope/leanscope-agent-kit --clients cursor
```

To diagnose a connection: `npx -y github:leanscope/leanscope-agent-kit --check --clients <client>`.
Details are in the [Agent Kit README](https://github.com/leanscope/leanscope-agent-kit).

To update the plugin later, run `npm run update:plugin`. VS Code and Cursor don't update it on
their own.

## License

[MIT](LICENSE)
