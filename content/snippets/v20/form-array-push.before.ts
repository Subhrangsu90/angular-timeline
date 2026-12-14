import { FormArray, FormControl } from '@angular/forms';

const guests = new FormArray([new FormControl('Mia')]);

// valueChanges sends a new list two times.
for (const name of ['Sam', 'Lee']) {
  guests.push(new FormControl(name));
}
