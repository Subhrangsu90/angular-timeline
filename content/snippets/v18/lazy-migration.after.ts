// ng generate @angular/core:route-lazy-loading
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'admin',
    loadComponent: () =>
      import('./admin.component').then(
        (m) => m.AdminComponent,
      ),
  },
];
