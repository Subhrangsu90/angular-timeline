import {
  Component,
  DestroyRef,
  inject,
} from '@angular/core';

// Any component can use this function.
function everySecond(work: () => void): void {
  const timer = setInterval(work, 1000);
  inject(DestroyRef).onDestroy(() => clearInterval(timer));
}

@Component({
  selector: 'app-clock',
  standalone: true,
  template: '{{ seconds }}',
})
export class ClockComponent {
  seconds = 0;

  constructor() {
    everySecond(() => this.seconds++);
  }
}
