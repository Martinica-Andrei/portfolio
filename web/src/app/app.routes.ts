import { Routes } from '@angular/router';
import { HomePage } from './features/home/home-page/home-page';
import { NotFoundPage } from './features/not-found/not-found-page/not-found-page';

export const routes: Routes = [
  { path: "", redirectTo: "home", pathMatch: "full" },
  { path: "home", component: HomePage, title: "Andrei-Marian Mărtinică | Software Developer" },
  {
    path: "**",
    loadComponent: () => import('./features/not-found/not-found-page/not-found-page').then(m => m.NotFoundPage),
    title: "Not Found" }
];
