import { inject } from '@angular/core';
import { Router, Routes } from '@angular/router';
import { HomePage } from './pages/home/home-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
    title: 'LeanScope MVP',
    // LeanScope opens the app at the theme's `uiBaseUrl` with `?sessionToken=…`: show that session.
    canActivate: [
      (route) =>
        route.queryParamMap.has('sessionToken')
          ? inject(Router).createUrlTree(['/session'], { queryParams: route.queryParams })
          : true,
    ],
  },
  {
    path: 'session',
    loadComponent: () => import('./pages/session/session-page').then((m) => m.SessionPage),
    title: 'Session · LeanScope MVP',
  },
  // Add your MVP's routes here; put their code under src/app/features/.
  { path: '**', redirectTo: '' },
];
