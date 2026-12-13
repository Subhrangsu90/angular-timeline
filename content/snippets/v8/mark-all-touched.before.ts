import { FormArray, FormGroup } from '@angular/forms';

// A hand-written helper, so that the errors appear
// when the user presses Submit.
export function touchAll(group: FormGroup | FormArray) {
  Object.keys(group.controls).forEach((key) => {
    const control = group.get(key);
    control.markAsTouched();

    if (
      control instanceof FormGroup ||
      control instanceof FormArray
    ) {
      touchAll(control);
    }
  });
}
