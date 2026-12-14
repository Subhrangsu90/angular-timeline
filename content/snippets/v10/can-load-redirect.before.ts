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
    if (this.auth.loggedIn) {
      return true;
    }
    // Starts a second navigation inside the first one.
    this.router.navigateByUrl('/login');
    return false;
  }
}
