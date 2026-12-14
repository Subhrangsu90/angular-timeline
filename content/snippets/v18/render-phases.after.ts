import {
  afterNextRender,
  Component,
  ElementRef,
  inject,
} from '@angular/core';

@Component({
  selector: 'app-tip',
  standalone: true,
  template: 'A short tip',
})
export class TipComponent {
  constructor() {
    const tip: HTMLElement =
      inject(ElementRef).nativeElement;

    afterNextRender({
      earlyRead: () => tip.offsetWidth,
      // Gets the result of earlyRead
      write: (width) => {
        tip.style.marginLeft = `${-width / 2}px`;
      },
    });
  }
}
