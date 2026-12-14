import { isFormArray, ValidatorFn } from '@angular/forms';

export const notEmpty: ValidatorFn = (control) => {
  if (!isFormArray(control)) {
    return null;
  }
  return control.controls.length ? null : { empty: true };
};
