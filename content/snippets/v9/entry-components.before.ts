import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { PopupComponent } from './popup.component';

@NgModule({
  imports: [BrowserModule],
  declarations: [AppComponent, PopupComponent],
  // Opened from code, so the compiler had to be told.
  entryComponents: [PopupComponent],
  bootstrap: [AppComponent],
})
export class AppModule {}
