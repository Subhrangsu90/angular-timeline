import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <button (click)="add()">{{ count }}</button>
  `,
})
export class CounterComponent {
  protected count = 0;

  protected add() {
    this.count++;
  }
}
