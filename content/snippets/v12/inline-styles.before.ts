import { Component } from '@angular/core';

@Component({
  selector: 'app-card',
  template: '<h2>Card</h2>',
  // Only plain CSS
  styles: [
    `
      h2 { color: #c3002f; }
      h2:hover { color: #dd0031; }
    `,
  ],
})
export class CardComponent {}
