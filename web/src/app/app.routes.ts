import { Routes } from '@angular/router';
import { HomePage } from './features/home/home-page/home-page';

export const routes: Routes = [
  { path: "", component: HomePage, title: "Andrei-Marian Mărtinică | Software Developer" },
  {
    path: "**",
    loadComponent: () => import('./features/not-found/not-found-page/not-found-page').then(m => m.NotFoundPage),
    title: "Not Found" }
];
