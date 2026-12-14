import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-price',
  template: '{{ amount.toFixed(2) }}',
})
export class PriceComponent {
  @Input() amount: number;
}

@Component({
  selector: 'app-cart',
  // The build stops: Type 'string' is not assignable
  // to type 'number'.
  template: '<app-price [amount]="total"></app-price>',
})
export class CartComponent {
  total = 'twenty';
}
