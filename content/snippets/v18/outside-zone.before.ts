import {
  Component,
  inject,
  NgZone,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-status',
  standalone: true,
  template: '{{ ready() ? "Ready" : "Please wait" }}',
})
export class StatusComponent {
  readonly ready = signal(false);

  constructor() {
    const zone = inject(NgZone);
    zone.runOutsideAngular(() => {
      setTimeout(() => {
        // Without run(), the page shows the old text
        // until something else starts a check.
        zone.run(() => this.ready.set(true));
      }, 2000);
    });
  }
}
