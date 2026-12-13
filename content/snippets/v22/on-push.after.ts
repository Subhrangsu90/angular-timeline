import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <button (click)="add()">{{ count() }}</button>
  `,
})
export class Counter {
  readonly count = signal(0);

  add() {
    this.count.update((n) => n + 1);
  }
}
