import { DatePipe, UpperCasePipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-title',
  // NG8113: DatePipe is not used within the template.
  imports: [DatePipe, UpperCasePipe],
  template: '<h1>{{ text() | uppercase }}</h1>',
})
export class TitleComponent {
  readonly text = input('');
}
