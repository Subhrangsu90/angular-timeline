import { FormControl, Validators } from '@angular/forms';

const phone = new FormControl('', Validators.minLength(6));

phone.addValidators(Validators.required);
phone.updateValueAndValidity();

phone.hasValidator(Validators.required); // true
