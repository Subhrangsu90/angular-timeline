import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-sign-up',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <label>
        Email
        <input type="email" formControlName="email" />
      </label>
      @if (form.controls.email.touched) {
        @if (form.controls.email.hasError('required')) {
          <p>Enter your email address.</p>
        }
      }
    </form>
  `,
})
export class SignUp {
  readonly form = new FormGroup({
    email: new FormControl('', [Validators.required]),
  });
}
