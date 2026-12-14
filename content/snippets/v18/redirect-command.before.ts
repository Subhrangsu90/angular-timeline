import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from './auth.service';

export const adminGuard: CanActivateFn = () => {
  if (inject(AuthService).isAdmin) {
    return true;
  }
  // Stops this navigation and starts a new one
  inject(Router).navigateByUrl('/login', {
    state: { reason: 'admin only' },
  });
  return false;
};
