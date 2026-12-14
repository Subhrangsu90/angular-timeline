import { Component, signal } from '@angular/core';
import {
  animate,
  style,
  transition,
  trigger,
} from '@angular/animations';

@Component({
  selector: 'app-notice',
  animations: [
    trigger('fade', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('200ms', style({ opacity: 1 })),
      ]),
      transition(':leave', [
        animate('200ms', style({ opacity: 0 })),
      ]),
    ]),
  ],
  template: `
    <button (click)="open.set(!open())">Notice</button>
    @if (open()) {
      <p @fade>We are closed on Monday.</p>
    }
  `,
})
export class Notice {
  readonly open = signal(false);
}
