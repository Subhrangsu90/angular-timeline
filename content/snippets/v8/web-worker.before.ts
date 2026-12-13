import { Component } from '@angular/core';

import { findPrimes } from './primes';

@Component({
  selector: 'app-primes',
  template: `
    <button (click)="start()">{{ count }} primes</button>
  `,
})
export class PrimesComponent {
  count = 0;

  start() {
    // The page freezes until this is done.
    this.count = findPrimes(5000000).length;
  }
}
