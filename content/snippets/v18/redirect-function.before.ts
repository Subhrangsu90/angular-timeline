import { inject } from '@angular/core';
import {
  CanActivateFn,
  Router,
  Routes,
} from '@angular/router';

import { EmptyComponent } from './empty.component';

const toFind: CanActivateFn = ({ queryParams }) =>
  inject(Router).createUrlTree([
    '/find',
    queryParams['q'] ?? 'all',
  ]);

export const routes: Routes = [
  {
    path: 'search',
    // A component that nobody ever sees
    component: EmptyComponent,
    canActivate: [toFind],
  },
];
