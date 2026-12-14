import { FormControl } from '@angular/forms';
import { merge } from 'rxjs';

const email = new FormControl('');

merge(email.valueChanges, email.statusChanges).subscribe(
  (valueOrStatus) => console.log(valueOrStatus),
);

// There is nothing for "touched": you don't know
// when the user has left the field.
