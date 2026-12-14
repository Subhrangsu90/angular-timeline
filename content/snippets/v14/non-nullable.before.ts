import { FormControl, FormGroup } from '@angular/forms';

const profile = new FormGroup({
  name: new FormControl('Asha', { nonNullable: true }),
  city: new FormControl('Pune', { nonNullable: true }),
  phone: new FormControl('', { nonNullable: true }),
});
