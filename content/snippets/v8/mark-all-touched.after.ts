import { FormGroup } from '@angular/forms';

export function showErrors(form: FormGroup) {
  form.markAllAsTouched();
}
