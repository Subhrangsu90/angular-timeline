import { FormControl } from '@angular/forms';

const country = new FormControl('India', {
  initialValueIsDefault: true,
});

country.setValue('Japan');
country.reset(); // India
