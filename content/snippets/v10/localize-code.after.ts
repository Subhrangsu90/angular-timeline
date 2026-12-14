import { Component } from '@angular/core';

@Component({
  selector: 'app-cart',
  template: '<button (click)="empty()">Empty</button>',
})
export class CartComponent {
  count = 3;

  empty() {
    // "ng xi18n --ivy" now finds this text too.
    alert($localize`Remove ${this.count}:count: items?`);
  }
}
