import {
  afterRender,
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
    // Runs each time Angular updates the page. You
    // can't scroll up: it always jumps to the end.
    afterRender({
      write: () => {
        const box = this.box().nativeElement;
        box.scrollTop = box.scrollHeight;
      },
    });
  }
}
