import { Component, signal } from '@angular/core';
import {
  form,
  FormField,
  max,
  min,
  required,
} from '@angular/forms/signals';

@Component({
  selector: 'app-booking',
  imports: [FormField],
  template: `
    <form>
      <label>
        Name <input [formField]="form.name" />
      </label>
      <label>
        Guests
        <input type="number" [formField]="form.guests" />
      </label>
      @for (error of form.guests().errors(); track error) {
        <p>{{ error.message }}</p>
      }
    </form>
  `,
})
export class Booking {
  readonly booking = signal({ name: '', guests: 2 });

  readonly form = form(this.booking, (path) => {
    required(path.name);
    min(path.guests, 1, { message: 'One guest or more.' });
    max(path.guests, 8, { message: 'We have 8 seats.' });
  });
}
