import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'sign-up',
  template: `
    <!-- Template-driven: everything is in the template. -->
    <form #signUp="ngForm">
      <input name="email" [(ngModel)]="email" required />
      <button [disabled]="signUp.invalid">Save</button>
    </form>

    <!-- Reactive: the form is in the class. -->
    <form [formGroup]="form">
      <input formControlName="email" />
      <button [disabled]="form.invalid">Save</button>
    </form>
  `,
})
export class SignUpComponent {
  email = '';

  form = new FormGroup({
    email: new FormControl('', Validators.required),
  });
}
