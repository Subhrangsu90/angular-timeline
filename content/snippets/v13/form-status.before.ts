import { FormControl } from '@angular/forms';

export function canSave(name: FormControl) {
  // status was any text, so this mistake was no error.
  return name.status === 'VALLID';
}
