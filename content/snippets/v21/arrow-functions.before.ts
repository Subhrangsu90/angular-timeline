import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <button type="button" (click)="addOne()">
      {{ count() }}
    </button>
  `,
})
export class Counter {
  readonly count = signal(0);

  addOne() {
    this.count.update((n) => n + 1);
  }
}
