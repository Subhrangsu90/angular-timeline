import { FormArray, FormControl } from '@angular/forms';

const guests = new FormArray([new FormControl('Mia')]);

// valueChanges sends a new list one time.
guests.push([
  new FormControl('Sam'),
  new FormControl('Lee'),
]);
