import { FormArray, ValidatorFn } from '@angular/forms';

// Trusts that the field is a list
export const notEmpty: ValidatorFn = (control) => {
  const list = control as FormArray;
  return list.controls.length ? null : { empty: true };
};
