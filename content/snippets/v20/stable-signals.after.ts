import {
  Component,
  effect,
  input,
  linkedSignal,
} from '@angular/core';

@Component({
  selector: 'app-size-picker',
  template: `
    @for (size of sizes(); track size) {
      <button (click)="chosen.set(size)">{{ size }}</button>
    }
    <p>Your size: {{ chosen() }}</p>
  `,
})
export class SizePicker {
  readonly sizes = input.required<string[]>();

  // Stable in 20: starts again when the sizes change.
  readonly chosen = linkedSignal(() => this.sizes()[0]);

  constructor() {
    // Stable in 20: runs when the chosen size changes.
    effect(() => {
      localStorage.setItem('size', this.chosen());
    });
  }
}
