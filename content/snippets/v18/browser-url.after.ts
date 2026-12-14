import { inject } from '@angular/core';
import {
  CanActivateFn,
  RedirectCommand,
  Router,
} from '@angular/router';

import { AuthService } from './auth.service';

export const adminGuard: CanActivateFn = (route, state) => {
  if (inject(AuthService).isAdmin) {
    return true;
  }
  // The address bar shows what the user asked for.
  const notFound = inject(Router).parseUrl('/not-found');
  return new RedirectCommand(notFound, {
    browserUrl: state.url,
  });
};
