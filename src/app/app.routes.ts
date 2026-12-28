import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home-page';
import { StarterLayout } from './pages/layout/starter-layout';
import { AppShell } from './features/shell/app-shell';
import { authGuard, entryVariantGuard } from '@leanscope/app-kit-angular';
import { entryGuard } from './features/launch/entry.guard';

export const routes: Routes = [
  {
    // Sign-in with the user's LeanScope account. `authGuard` sends everyone here first.
    path: 'login',
    loadComponent: () => import('./features/login/login-page').then((m) => m.LoginPage),
    title: 'Sign in',
  },
  {
    // Joins a running session with its token or address, pasted into a masked field. No guard: the
    // token is the authorization.
    path: 'connect',
    loadComponent: () =>
      import('@leanscope/app-kit-angular/ui').then((m) => m.SessionConnectPage),
    data: { language: 'en' },
    title: 'Connect to a session',
  },
  {
    // The same page on the start page's address, `/?variant=token`: an app resource with
    // `variant = token` opens there, and a web host has only `/` to serve. `variant=login` needs no
    // route: the start page's guard asks for the login.
    path: '',
    pathMatch: 'full',
    canMatch: [entryVariantGuard('token')],
    loadComponent: () =>
      import('@leanscope/app-kit-angular/ui').then((m) => m.SessionConnectPage),
    data: { language: 'en' },
    title: 'Connect to a session',
  },
  {
    // The app shell (header with logo and breadcrumb). To drop it, replace this route
    // by its children. Embedded in an iframe it steps aside on its own (see ShellContext).
    path: '',
    pathMatch: 'full',
    component: AppShell,
    // An app address (`?repo=…&app=…[&choreo=…]`, `AppAddress` in @leanscope/app-kit-angular)
    // runs that app resource. A deployed app opened directly goes on to `/apps` (see entryGuard).
    canActivate: [entryGuard],
    children: [
      {
        // The generic session view. Replace it by your MVP's first screen (src/app/features/).
        path: '',
        loadComponent: () => import('./pages/session/session-page').then((m) => m.SessionPage),
        title: 'Session · LeanScope MVP',
      },
    ],
  },
  {
    // The app resources (Custom Agentic Session Apps) of this app the user reaches.
    path: 'apps',
    canActivate: [authGuard],
    loadComponent: () => import('./features/launch/launch-page').then((m) => m.LaunchPage),
    title: 'Apps',
  },
  {
    // What is missing in the setup.
    path: '',
    component: StarterLayout,
    children: [{ path: 'setup', component: HomePage, title: 'Setup · LeanScope MVP' }],
  },
  { path: '**', redirectTo: '' },
];
