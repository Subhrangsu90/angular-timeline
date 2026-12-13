import {
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';

export const form = new FormGroup({
  email: new FormControl('', {
    validators: [Validators.required, Validators.email],
    updateOn: 'blur', // or 'submit', or 'change'
  }),
});
