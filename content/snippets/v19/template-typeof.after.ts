import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-price',
  imports: [DecimalPipe],
  template: `
    @let value = price();

    @if (typeof value === 'string') {
      {{ value }}
    } @else {
      € {{ value | number: '1.2-2' }}
    }
  `,
})
export class PriceComponent {
  readonly price = input.required<string | number>();
}
