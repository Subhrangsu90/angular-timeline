import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-filter',
  template: `
    <button type="button" (click)="show('tea')">Tea</button>
  `,
})
export class ProductFilter {
  private readonly router = inject(Router);

  show(kind: string) {
    // The list changes, but the page does not jump up.
    this.router.navigate([], {
      queryParams: { kind },
      scroll: 'manual',
    });
  }
}
