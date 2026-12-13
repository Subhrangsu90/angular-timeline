// primes.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-primes',
  template: `
    <button (click)="start()">{{ count }} primes</button>
  `,
})
export class PrimesComponent {
  count = 0;

  start() {
    const worker = new Worker('./primes.worker', {
      type: 'module',
    });
    worker.onmessage = ({ data }) => (this.count = data);
    worker.postMessage(5000000);
  }
}

// primes.worker.ts, from: ng generate web-worker primes
// addEventListener('message', ({ data }) => {
//   postMessage(findPrimes(data).length);
// });
