import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-cart-actions',
  imports: [MatButtonModule],
  template: `
    <button mat-button>Cancel</button>
    <button mat-flat-button>Pay</button>
  `,
})
export class CartActions {}
