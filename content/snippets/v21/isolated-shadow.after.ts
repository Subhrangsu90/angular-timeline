import {
  Component,
  ViewEncapsulation,
} from '@angular/core';

@Component({
  selector: 'app-chat-button',
  template: `<button type="button">Chat with us</button>`,
  styles: `
    button {
      background: navy;
      color: white;
    }
  `,
  // CSS of other components can’t change this button.
  encapsulation:
    ViewEncapsulation.ExperimentalIsolatedShadowDom,
})
export class ChatButton {}
