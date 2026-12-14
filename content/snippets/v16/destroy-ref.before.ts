import { Component, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-clock',
  standalone: true,
  template: '{{ seconds }}',
})
export class ClockComponent implements OnDestroy {
  seconds = 0;

  // The start and the end are in two places,
  // and each component with a timer repeats them.
  private timer = setInterval(() => this.seconds++, 1000);

  ngOnDestroy(): void {
    clearInterval(this.timer);
  }
}
