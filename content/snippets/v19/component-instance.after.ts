import { NgComponentOutlet } from '@angular/common';
import { Component } from '@angular/core';

import { ClockComponent } from './clock.component';

@Component({
  selector: 'app-widget',
  imports: [NgComponentOutlet],
  template: `
    <ng-container
      #outlet="ngComponentOutlet"
      [ngComponentOutlet]="widget"
    />
    <button (click)="outlet.componentInstance?.reset()">
      Reset
    </button>
  `,
})
export class WidgetComponent {
  readonly widget = ClockComponent;
}
