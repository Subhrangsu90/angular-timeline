import { mapToCanActivate, Routes } from '@angular/router';

import { AdminComponent } from './admin.component';
import { AdminGuard } from './admin.guard';

export const routes: Routes = [
  {
    path: 'admin',
    component: AdminComponent,
    // Makes a function from the class you already have
    canActivate: mapToCanActivate([AdminGuard]),
  },
];
