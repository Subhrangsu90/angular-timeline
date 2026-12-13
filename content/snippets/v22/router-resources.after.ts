// Also add withRouterResources() to provideRouter().
import { inject, resource } from '@angular/core';
import { Routes } from '@angular/router';
import { UserPage } from './user-page';
import { UserService } from './user-service';

export const routes: Routes = [
  {
    path: 'user/:id',
    component: UserPage,
    resources: (ctx) => {
      const users = inject(UserService);
      return {
        user: resource({
          params: () => ctx.params()['id'],
          loader: ({ params: id }) => users.getUser(id),
        }),
      };
    },
  },
];
