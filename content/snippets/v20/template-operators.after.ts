import { Component, signal } from '@angular/core';

type Stock = Record<string, number>;

@Component({
  selector: 'app-tile',
  template: `
    @if ('red' in stock()) {
      <p>Red is in stock.</p>
    }
    <p>Area: {{ side() ** 2 }} cm²</p>
  `,
})
export class Tile {
  readonly side = signal(12);
  readonly stock = signal<Stock>({ red: 3 });
}
