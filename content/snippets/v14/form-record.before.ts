import {
  FormControl,
  UntypedFormGroup,
} from '@angular/forms';

// The subjects come from the server
const marks = new UntypedFormGroup({});
marks.addControl('maths', new FormControl(80));

const maths = marks.value['maths']; // any
