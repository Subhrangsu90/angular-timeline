import { ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-to-top',
  template: `<button (click)="up()">Back to top</button>`,
})
export class ToTop {
  private readonly scroller = inject(ViewportScroller);

  up(): void {
    this.scroller.scrollToPosition([0, 0], {
      behavior: 'smooth',
    });
  }
}
