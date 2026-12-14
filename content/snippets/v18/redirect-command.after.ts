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
  const login = inject(Router).parseUrl('/login');
  return new RedirectCommand(login, {
    state: { reason: 'admin only' },
  });
};
