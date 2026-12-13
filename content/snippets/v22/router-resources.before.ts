import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  Routes,
} from '@angular/router';
import { UserPage } from './user-page';
import { UserService } from './user-service';

export const routes: Routes = [
  {
    path: 'user/:id',
    component: UserPage,
    resolve: {
      user: (route: ActivatedRouteSnapshot) =>
        inject(UserService).getUser(route.params['id']),
    },
  },
];
