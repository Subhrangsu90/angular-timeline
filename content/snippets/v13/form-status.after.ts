import { FormControl } from '@angular/forms';

export function canSave(name: FormControl) {
  // 'VALID', 'INVALID', 'PENDING' or 'DISABLED'.
  // Any other text stops the build.
  return name.status === 'VALID';
}
