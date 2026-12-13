import {
  Component,
  ViewEncapsulation,
} from '@angular/core';

// Registered with createCustomElement() as <my-card>.
@Component({
  selector: 'app-card',
  encapsulation: ViewEncapsulation.ShadowDom,
  template: `
    <header><slot name="title"></slot></header>
    <slot></slot>
  `,
})
export class CardComponent {}

// On any page:
// <my-card>
//   <h2 slot="title">Opening hours</h2>
//   <p>Every day from 9 to 5.</p>
// </my-card>
