import { FormControl } from '@angular/forms';

const country = new FormControl('India');

country.setValue('Japan');
country.reset(); // null, not India
