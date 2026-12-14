import { Injectable } from '@angular/core';
import { CanLoad, Router } from '@angular/router';

import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanLoad {
  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  canLoad() {
    return (
      this.auth.loggedIn || this.router.parseUrl('/login')
    );
  }
}
