import { Component, input, signal } from '@angular/core';
import { Chart } from './chart';

@Component({
  selector: 'app-sales',
  imports: [Chart],
  template: `
    <app-chart [data]="[...months(), today()]" />
  `,
})
export class Sales {
  readonly months = input<number[]>([]);
  readonly today = signal(12);
}
