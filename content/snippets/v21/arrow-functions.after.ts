import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <button
      type="button"
      (click)="count.update((n) => n + 1)"
    >
      {{ count() }}
    </button>
  `,
})
export class Counter {
  readonly count = signal(0);
}
