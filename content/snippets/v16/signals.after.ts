import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-cart',
  standalone: true,
  template: `Total: {{ total() }}`,
})
export class CartComponent {
  readonly prices = signal([5, 10]);
  // Runs again only after prices has changed
  readonly total = computed(() =>
    this.prices().reduce((a, b) => a + b, 0),
  );

  add(price: number): void {
    this.prices.update((prices) => [...prices, price]);
  }
}
