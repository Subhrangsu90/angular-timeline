import {
  Component,
  computed,
  input,
  signal,
} from '@angular/core';
import { Chart } from './chart';

@Component({
  selector: 'app-sales',
  imports: [Chart],
  template: `<app-chart [data]="data()" />`,
})
export class Sales {
  readonly months = input<number[]>([]);
  readonly today = signal(12);

  readonly data = computed(() => [
    ...this.months(),
    this.today(),
  ]);
}
