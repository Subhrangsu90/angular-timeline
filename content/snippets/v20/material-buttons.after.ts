import { Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-cart-actions',
  imports: [MatButtonModule],
  template: `
    <button matButton>Cancel</button>
    <button matButton="tonal">Save for later</button>
    <button [matButton]="ready() ? 'filled' : 'outlined'">
      Pay
    </button>
  `,
})
export class CartActions {
  readonly ready = input(false);
}
