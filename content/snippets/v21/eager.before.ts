import {
  ChangeDetectionStrategy,
  Component,
} from '@angular/core';

@Component({
  selector: 'app-clock',
  template: '{{ time }}',
  changeDetection: ChangeDetectionStrategy.Default,
})
export class Clock {
  time = '12:00';
}
