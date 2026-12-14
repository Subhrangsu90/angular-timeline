import { FormControl, FormGroup } from '@angular/forms';

const login = new FormGroup({
  email: new FormControl(''),
  password: new FormControl(''),
});

// A spelling mistake, but no error: the value is "any"
const email = login.value.emial;
