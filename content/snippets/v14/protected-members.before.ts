import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <button (click)="add()">{{ count }}</button>
  `,
})
export class CounterComponent {
  // Public, only because the template uses them
  count = 0;

  add() {
    this.count++;
  }
}
