import { inject } from '@angular/core';
import {
  CanActivateFn,
  RedirectCommand,
  Router,
} from '@angular/router';

import { AuthService } from './auth.service';

export const adminGuard: CanActivateFn = () => {
  if (inject(AuthService).isAdmin) {
    return true;
  }
  // The address bar changes to /not-found.
  const notFound = inject(Router).parseUrl('/not-found');
  return new RedirectCommand(notFound);
};
