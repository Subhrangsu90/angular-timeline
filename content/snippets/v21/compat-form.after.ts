import { Component, signal } from '@angular/core';
import {
  FormControl,
  ReactiveFormsModule,
} from '@angular/forms';
import {
  FormField,
  required,
} from '@angular/forms/signals';
import { compatForm } from '@angular/forms/signals/compat';
import { strongPassword } from './old-validators';

@Component({
  selector: 'app-sign-in',
  imports: [FormField, ReactiveFormsModule],
  template: `
    <label>
      Email <input [formField]="form.email" />
    </label>
    <label>
      Password
      <input type="password" [formControl]="password" />
    </label>
  `,
})
export class SignIn {
  // An old control with a rule that is hard to move.
  readonly password = new FormControl('', {
    nonNullable: true,
    validators: strongPassword,
  });

  readonly form = compatForm(
    signal({ email: '', password: this.password }),
    (path) => {
      required(path.email);
    },
  );
}
