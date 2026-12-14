import {
  Component,
  forwardRef,
  signal,
} from '@angular/core';
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';

@Component({
  selector: 'app-stars',
  template: `
    @for (star of [1, 2, 3, 4, 5]; track star) {
      <button
        type="button"
        [aria-label]="star + ' of 5 stars'"
        (click)="choose(star)"
      >
        {{ star <= value() ? '★' : '☆' }}
      </button>
    }
  `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Stars),
      multi: true,
    },
  ],
})
export class Stars implements ControlValueAccessor {
  readonly value = signal(0);
  private onChange = (value: number) => {};

  choose(value: number) {
    this.value.set(value);
    this.onChange(value);
  }

  writeValue(value: number) {
    this.value.set(value);
  }

  registerOnChange(fn: (value: number) => void) {
    this.onChange = fn;
  }

  registerOnTouched() {}
}
