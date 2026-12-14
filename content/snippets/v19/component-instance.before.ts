import {
  Component,
  ComponentRef,
  OnInit,
  viewChild,
  ViewContainerRef,
} from '@angular/core';

import { ClockComponent } from './clock.component';

@Component({
  selector: 'app-widget',
  template: `
    <ng-container #place />
    <button (click)="clock.instance.reset()">Reset</button>
  `,
})
export class WidgetComponent implements OnInit {
  readonly place = viewChild.required('place', {
    read: ViewContainerRef,
  });
  clock!: ComponentRef<ClockComponent>;

  ngOnInit(): void {
    this.clock =
      this.place().createComponent(ClockComponent);
  }
}
