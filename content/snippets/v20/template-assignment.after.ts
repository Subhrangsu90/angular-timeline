import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <button (click)="count += 1">Add one</button>
    <button (click)="name ??= 'Mia'">Use my name</button>
    <p>{{ name ?? 'Nobody' }}: {{ count }}</p>
  `,
})
export class Counter {
  count = 0;
  name?: string;
}
