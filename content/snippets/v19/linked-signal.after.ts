import {
  Component,
  input,
  linkedSignal,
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

  // Starts again when the sizes change.
  readonly choice = linkedSignal(() => this.sizes()[0]);
}
