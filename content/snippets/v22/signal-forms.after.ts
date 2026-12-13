import { Component, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';

@Component({
  selector: 'app-sign-up',
  imports: [FormField],
  template: `
    <form>
      <label>
        Email
        <input type="email" [formField]="form.email" />
      </label>
      @if (form.email().touched()) {
        @for (error of form.email().errors(); track error) {
          <p>{{ error.message }}</p>
        }
      }
    </form>
  `,
})
export class SignUp {
  readonly model = signal({ email: '' });

  readonly form = form(this.model, (path) => {
    required(path.email, {
      message: 'Enter your email address.',
    });
  });
}
