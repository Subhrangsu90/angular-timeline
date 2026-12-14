import { FormControl, FormGroup } from '@angular/forms';

const login = new FormGroup({
  email: new FormControl(''),
  password: new FormControl(''),
});

const email = login.value.email;

// login.value.emial
// Error: Property 'emial' does not exist on type ...
// Did you mean 'email'?
