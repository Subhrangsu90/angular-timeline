import { Component, ViewContainerRef } from '@angular/core';

import { PopupComponent } from './popup.component';

@Component({
  selector: 'app-page',
  template: '<button (click)="open()">Open</button>',
})
export class PageComponent {
  constructor(private container: ViewContainerRef) {}

  open() {
    const popup =
      this.container.createComponent(PopupComponent);
    popup.instance.message = 'Saved';
  }
}
