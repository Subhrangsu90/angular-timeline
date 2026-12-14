import { Injectable } from '@angular/core';
import { CanActivate, Routes } from '@angular/router';

import { AuthService } from './auth.service';
import { CartComponent } from './cart.component';

@Injectable({ providedIn: 'root' })
export class LoginGuard implements CanActivate {
  constructor(private auth: AuthService) {}

  canActivate() {
    return this.auth.loggedIn;
  }
}

const routes: Routes = [
  {
    path: 'cart',
    component: CartComponent,
    canActivate: [LoginGuard],
  },
];
