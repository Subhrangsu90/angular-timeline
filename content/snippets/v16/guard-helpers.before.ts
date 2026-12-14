import { Routes } from '@angular/router';

import { AdminComponent } from './admin.component';
import { AdminGuard } from './admin.guard';

export const routes: Routes = [
  {
    path: 'admin',
    component: AdminComponent,
    // A class here is deprecated since 15.2.
    canActivate: [AdminGuard],
  },
];
