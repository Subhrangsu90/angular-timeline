import {
  Component,
  ComponentFactoryResolver,
  ViewContainerRef,
} from '@angular/core';

import { PopupComponent } from './popup.component';

@Component({
  selector: 'app-page',
  template: '<button (click)="open()">Open</button>',
})
export class PageComponent {
  constructor(
    private container: ViewContainerRef,
    private resolver: ComponentFactoryResolver
  ) {}

  open() {
    const factory =
      this.resolver.resolveComponentFactory(PopupComponent);
    const popup = this.container.createComponent(factory);
    popup.instance.message = 'Saved';
  }
}
