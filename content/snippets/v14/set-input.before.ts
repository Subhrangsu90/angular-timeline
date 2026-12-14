import { Component, ViewContainerRef } from '@angular/core';

import { PopupComponent } from './popup.component';

@Component({ selector: 'app-page', template: 'Page' })
export class PageComponent {
  constructor(private container: ViewContainerRef) {}

  open() {
    const popup =
      this.container.createComponent(PopupComponent);

    // Does not run ngOnChanges
    popup.instance.message = 'Saved';
  }
}
