import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Livres } from './livres/livres';
import { Editbook } from './editbook/editbook';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'addbook', component: Livres },
  { path: 'editbook', component: Editbook },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' },
];
