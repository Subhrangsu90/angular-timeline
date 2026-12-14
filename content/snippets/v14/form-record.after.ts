import { FormControl, FormRecord } from '@angular/forms';

// The subjects come from the server
type Mark = FormControl<number | null>;
const marks = new FormRecord<Mark>({});
marks.addControl('maths', new FormControl(80));

const maths = marks.value['maths']; // a number, or empty
