import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-price',
  standalone: true,
  template: '{{ amount }} €',
})
export class PriceComponent implements OnInit {
  @Input() amount?: number;

  ngOnInit(): void {
    // You see this only when the page is open.
    if (this.amount === undefined) {
      throw new Error('app-price needs an amount');
    }
  }
}
