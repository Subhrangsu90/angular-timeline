import { Component } from '@angular/core';

@Component({
  selector: 'app-card',
  template: '<h2>Card</h2>',
  // angular.json: "inlineStyleLanguage": "scss"
  styles: [
    `
      $red: #c3002f;
      h2 {
        color: $red;
        &:hover { color: lighten($red, 5%); }
      }
    `,
  ],
})
export class CardComponent {}
