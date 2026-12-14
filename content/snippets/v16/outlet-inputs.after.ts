import { NgComponentOutlet } from '@angular/common';
import { Component } from '@angular/core';

import { NewsComponent } from './news.component';

@Component({
  selector: 'app-widget',
  standalone: true,
  imports: [NgComponentOutlet],
  template: `
    <ng-container
      *ngComponentOutlet="widget; inputs: inputs"
    />
  `,
})
export class WidgetComponent {
  widget = NewsComponent;
  inputs = { topic: 'Sport' };
}
