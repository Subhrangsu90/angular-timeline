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
    inject(NgZone).runOutsideAngular(() => {
      setTimeout(() => this.ready.set(true), 2000);
    });
  }
}
