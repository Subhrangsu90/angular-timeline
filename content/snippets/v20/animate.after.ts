import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-notice',
  styles: `
    .fade-in { animation: fade 200ms; }
    .fade-out { animation: fade 200ms reverse; }
    @keyframes fade { from { opacity: 0; } }
  `,
  template: `
    <button (click)="open.set(!open())">Notice</button>
    @if (open()) {
      <p animate.enter="fade-in" animate.leave="fade-out">
        We are closed on Monday.
      </p>
    }
  `,
})
export class Notice {
  readonly open = signal(false);
}
