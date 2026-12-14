import { Component, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

// Use it like this: <app-stars [formField]="form.stars" />
@Component({
  selector: 'app-stars',
  template: `
    @for (star of [1, 2, 3, 4, 5]; track star) {
      <button
        type="button"
        [aria-label]="star + ' of 5 stars'"
        (click)="value.set(star)"
      >
        {{ star <= value() ? '★' : '☆' }}
      </button>
    }
  `,
})
export class Stars implements FormValueControl<number> {
  readonly value = model(0);
}
