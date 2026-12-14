import {
  afterRenderEffect,
  Component,
  ElementRef,
  input,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'app-chat',
  template: '<pre #box>{{ text() }}</pre>',
})
export class ChatComponent {
  readonly text = input('');
  readonly box =
    viewChild.required<ElementRef<HTMLElement>>('box');

  constructor() {
    // Runs only when there is a new text.
    afterRenderEffect({
      write: () => {
        this.text();
        const box = this.box().nativeElement;
        box.scrollTop = box.scrollHeight;
      },
    });
  }
}
