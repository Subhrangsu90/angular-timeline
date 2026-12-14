import {
  afterNextRender,
  AfterRenderPhase,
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
    let width = 0;

    afterNextRender(() => (width = tip.offsetWidth), {
      phase: AfterRenderPhase.EarlyRead,
    });
    afterNextRender(
      () => (tip.style.marginLeft = `${-width / 2}px`),
      { phase: AfterRenderPhase.Write },
    );
  }
}
