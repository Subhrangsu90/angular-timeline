import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [AsyncPipe],
  template: `Total: {{ total$ | async }}`,
})
export class CartComponent {
  readonly prices$ = new BehaviorSubject([5, 10]);
  readonly total$ = this.prices$.pipe(
    map((prices) => prices.reduce((a, b) => a + b, 0)),
  );

  add(price: number): void {
    this.prices$.next([...this.prices$.value, price]);
  }
}
