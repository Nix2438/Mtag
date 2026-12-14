import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'carte',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'carte',
    loadComponent: () => import('./pages/carte/carte.page').then((m) => m.CartePage),
  },
  {
    path: 'horaires',
    loadComponent: () => import('./pages/horaires/horaires.page').then((m) => m.HorairesPage),
  },
];
