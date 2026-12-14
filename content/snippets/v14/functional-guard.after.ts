import { inject } from '@angular/core';
import { Routes } from '@angular/router';

import { AuthService } from './auth.service';
import { CartComponent } from './cart.component';

const routes: Routes = [
  {
    path: 'cart',
    component: CartComponent,
    canActivate: [() => inject(AuthService).loggedIn],
  },
];
