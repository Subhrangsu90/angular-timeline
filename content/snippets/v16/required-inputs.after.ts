import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-price',
  standalone: true,
  template: '{{ amount }} €',
})
export class PriceComponent {
  @Input({ required: true }) amount!: number;
}

// <app-price /> now stops the build:
// NG8008: Required input 'amount' from component
// PriceComponent must be specified.
