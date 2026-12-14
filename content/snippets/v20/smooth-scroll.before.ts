import { Component } from '@angular/core';

@Component({
  selector: 'app-to-top',
  template: `<button (click)="up()">Back to top</button>`,
})
export class ToTop {
  up(): void {
    // Does not work on the server.
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
