import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-booking',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <label>
        Name <input formControlName="name" />
      </label>
      <label>
        Guests
        <input type="number" formControlName="guests" />
      </label>
      @if (form.controls.guests.hasError('max')) {
        <p>We have only 8 seats.</p>
      }
    </form>
  `,
})
export class Booking {
  private readonly fb = inject(FormBuilder).nonNullable;

  readonly form = this.fb.group({
    name: ['', Validators.required],
    guests: [2, [Validators.min(1), Validators.max(8)]],
  });
}
