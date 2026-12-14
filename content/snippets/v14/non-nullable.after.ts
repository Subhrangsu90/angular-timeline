import { FormBuilder } from '@angular/forms';

const builder = new FormBuilder();

const profile = builder.nonNullable.group({
  name: 'Asha',
  city: 'Pune',
  phone: '',
});

profile.reset(); // Asha and Pune again, not null
