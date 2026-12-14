import {
  afterRender,
  Component,
  ElementRef,
  inject,
} from '@angular/core';

@Component({
  selector: 'app-chat-log',
  template: `<ng-content />`,
})
export class ChatLog {
  constructor() {
    const ref = inject<ElementRef<HTMLElement>>(ElementRef);
    const host = ref.nativeElement;

    // Once, or every time? The name does not say.
    afterRender({
      write: () => host.scrollTo(0, host.scrollHeight),
    });
  }
}
