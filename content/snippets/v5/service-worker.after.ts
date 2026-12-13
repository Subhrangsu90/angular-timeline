import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {
  ServiceWorkerModule,
} from '@angular/service-worker';

import { environment } from '../environments/environment';
import { AppComponent } from './app.component';

@NgModule({
  imports: [
    BrowserModule,
    ServiceWorkerModule.register('/ngsw-worker.js', {
      enabled: environment.production,
    }),
  ],
  declarations: [AppComponent],
  bootstrap: [AppComponent],
})
export class AppModule {}
