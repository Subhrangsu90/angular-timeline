import {
  FormControl,
  TouchedChangeEvent,
  ValueChangeEvent,
} from '@angular/forms';

const email = new FormControl('');

email.events.subscribe((event) => {
  if (event instanceof ValueChangeEvent) {
    console.log('New value:', event.value);
  }
  if (event instanceof TouchedChangeEvent) {
    console.log('Touched:', event.touched);
  }
});
