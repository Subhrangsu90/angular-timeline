import { Routes } from '@angular/router';

// A string. Only Angular's own tools understand it.
export const routes: Routes = [
  {
    path: 'admin',
    loadChildren: './admin/admin.module#AdminModule',
  },
];
