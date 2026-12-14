import {
  afterEveryRender,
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

    afterEveryRender({
      write: () => host.scrollTo(0, host.scrollHeight),
    });
  }
}
