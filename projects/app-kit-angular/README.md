# @leanscope/app-kit-angular

Build Angular apps on LeanScope choreos. The kit holds everything an app needs that is not about
its own domain: it talks to the LeanScope Agent Server, signs the user in, launches an app
resource, binds screens to the session and brings a brandable design system.

Requires Angular 22 and LeanScope Agent Server 0.216.0 or newer.

## Entry points

| Import | What it holds |
|---|---|
| `@leanscope/app-kit-angular` | `provideLeanScope`, `LeanScopeSessionService`, `LeanScopeAuthService`, `authGuard`, `LeanScopeLaunch`, `AppAddress`, `AppLauncherService`, `LeanScopeAppsService`, `RepositoryResourcesService`, the agent server's types, answer fields, pending uploads, the session model |
| `@leanscope/app-kit-angular/binding` | `provideSessionBinding`, `LeanScopeSessionBinding`: which area of a screen stands for which choreo, which slot for which field |
| `@leanscope/app-kit-angular/ui` | `ls-pending-step-form`, `ls-support-widget`, `ls-sync-notice`, `[lsArea]`, the transcript |
| `@leanscope/app-kit-angular/design-system` | `DsButton`, `DsChip`, `DsIcon`, `DsMarkdown`, `DsStatus`, … and `BrandService` with its `BRAND_ID` token |
| `@leanscope/app-kit-angular/styles/tokens` | the design tokens (Sass): `@use '@leanscope/app-kit-angular/styles/tokens';` |

## Use

```ts
// app.config.ts
import { provideLeanScope } from '@leanscope/app-kit-angular';
import { BRAND_ID, BrandService } from '@leanscope/app-kit-angular/design-system';

export const appConfig: ApplicationConfig = {
  providers: [
    provideLeanScope(environment.leanscope),
    { provide: BRAND_ID, useValue: 'default' }, // a folder under public/brands/
    provideAppInitializer(() => inject(BrandService).init()),
  ],
};
```

`dompurify` and `marked` are peer dependencies (the markdown component uses them).

## Work on the kit

In this repository the starter app imports the kit from its sources (`paths` in `tsconfig.json`),
so a change shows at once.

```sh
npx ng test app-kit-angular --watch=false   # the kit's unit tests
npx ng build app-kit-angular                # the package, in dist/app-kit-angular
```

To try an unpublished build in another app: `npm pack` in `dist/app-kit-angular`, then
`npm install <path to the .tgz>` there.

## Release

Set the version in `projects/app-kit-angular/package.json`, then push a tag
`app-kit-angular-v<version>`. The workflow `.github/workflows/publish-app-kit.yml` tests, builds
and publishes to npm. It needs the repository secret `NPM_TOKEN` of the `@leanscope` organisation.
