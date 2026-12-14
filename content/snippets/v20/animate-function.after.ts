import {
  AnimationCallbackEvent,
  Component,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-notice',
  template: `
    <button (click)="open.set(!open())">Notice</button>
    @if (open()) {
      <p (animate.leave)="shrink($event)">See you soon.</p>
    }
  `,
})
export class Notice {
  readonly open = signal(false);

  shrink(event: AnimationCallbackEvent): void {
    // Here it is the browser. It can also be a library.
    const animation = event.target.animate(
      { opacity: 0, scale: 0.5 },
      200,
    );

    // Angular now removes the element.
    animation.onfinish = () => event.animationComplete();
  }
}
