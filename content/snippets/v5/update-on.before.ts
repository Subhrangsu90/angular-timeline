import {
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';

// The email is checked on every key press, so an error
// appears while the user is still typing.
export const form = new FormGroup({
  email: new FormControl('', [
    Validators.required,
    Validators.email,
  ]),
});
