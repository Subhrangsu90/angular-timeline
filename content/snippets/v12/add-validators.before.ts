import { FormControl, Validators } from '@angular/forms';

const phone = new FormControl('', Validators.minLength(6));

// Replaces the old rules, so you repeat them all.
phone.setValidators([
  Validators.minLength(6),
  Validators.required,
]);
phone.updateValueAndValidity();
