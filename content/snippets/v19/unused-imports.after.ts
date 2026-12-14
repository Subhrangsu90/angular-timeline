import { UpperCasePipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-title',
  imports: [UpperCasePipe],
  template: '<h1>{{ text() | uppercase }}</h1>',
})
export class TitleComponent {
  readonly text = input('');
}
