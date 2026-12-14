import {
  Component,
  effect,
  input,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-size-picker',
  template: `
    @for (size of sizes(); track size) {
      <button (click)="choice.set(size)">{{ size }}</button>
    }
    <p>Your size: {{ choice() }}</p>
  `,
})
export class SizePickerComponent {
  readonly sizes = input.required<string[]>();
  readonly choice = signal('');

  constructor() {
    // Another product has other sizes: start again.
    effect(() => this.choice.set(this.sizes()[0]), {
      allowSignalWrites: true,
    });
  }
}
