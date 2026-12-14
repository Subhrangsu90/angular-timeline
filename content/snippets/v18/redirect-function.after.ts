import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'search',
    redirectTo: ({ queryParams }) =>
      `/find/${queryParams['q'] ?? 'all'}`,
  },
];
