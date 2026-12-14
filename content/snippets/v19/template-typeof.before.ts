import { Component, input } from '@angular/core';

@Component({
  selector: 'app-price',
  template: `
    @if (isText()) {
      {{ price() }}
    } @else {
      € {{ price() }}
    }
  `,
})
export class PriceComponent {
  readonly price = input.required<string | number>();

  isText(): boolean {
    return typeof this.price() === 'string';
  }
}
