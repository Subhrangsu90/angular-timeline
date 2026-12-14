import { Component, input } from '@angular/core';

@Component({
  selector: 'app-order-status',
  template: `
    @let current = status();
    @switch (current) {
      @case ('paid') {
        <p>We pack your order.</p>
      }
      @case ('sent') {
        <p>Your order is on its way.</p>
      }
      @default never;
    }
  `,
})
export class OrderStatus {
  // Add 'lost' here, and the build shows an error above.
  readonly status = input.required<'paid' | 'sent'>();
}
