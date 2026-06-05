import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Races } from './races/races';
import { AjoutVille } from './ajout-ville/ajout-ville';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'races', component: Races, canActivate: [authGuard] },
  { path: 'ajouter', component: AjoutVille, canActivate: [authGuard] },
  { path: '', redirectTo: 'races', pathMatch: 'full' },
];
