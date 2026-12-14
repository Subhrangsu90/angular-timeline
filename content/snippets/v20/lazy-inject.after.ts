import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { Flags } from './flags';

export const routes: Routes = [
  {
    path: 'checkout',
    // inject() works here since 20.1.
    loadComponent: () =>
      inject(Flags).newCheckout
        ? import('./fast-checkout').then((m) => m.Fast)
        : import('./checkout').then((m) => m.Checkout),
  },
];
