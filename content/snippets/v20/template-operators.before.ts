import { Component, signal } from '@angular/core';

type Stock = Record<string, number>;

@Component({
  selector: 'app-tile',
  template: `
    @if (hasRed()) {
      <p>Red is in stock.</p>
    }
    <p>Area: {{ area() }} cm²</p>
  `,
})
export class Tile {
  readonly side = signal(12);
  readonly stock = signal<Stock>({ red: 3 });

  hasRed(): boolean {
    return 'red' in this.stock();
  }

  area(): number {
    return this.side() ** 2;
  }
}
