import { FormControl, FormGroup } from '@angular/forms';
import { email, required } from '@angular/forms/signals';
import {
  SignalFormControl,
} from '@angular/forms/signals/compat';

// The form stays as it is. Only one control is new.
export const createCustomer = () =>
  new FormGroup({
    name: new FormControl('', { nonNullable: true }),
    email: new SignalFormControl('', (path) => {
      required(path);
      email(path);
    }),
  });
