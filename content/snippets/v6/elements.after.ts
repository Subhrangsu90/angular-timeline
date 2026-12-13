import { Injector, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { createCustomElement } from '@angular/elements';

import { PopupComponent } from './popup.component';

@NgModule({
  imports: [BrowserModule],
  declarations: [PopupComponent],
  entryComponents: [PopupComponent],
})
export class AppModule {
  constructor(injector: Injector) {
    const Popup = createCustomElement(PopupComponent, {
      injector,
    });

    // Now any page can use <my-popup message="Hello">.
    customElements.define('my-popup', Popup);
  }

  ngDoBootstrap() {}
}
