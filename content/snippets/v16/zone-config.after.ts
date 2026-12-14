import { provideZoneChangeDetection } from '@angular/core';
import {
  bootstrapApplication,
} from '@angular/platform-browser';

import { AppComponent } from './app.component';

bootstrapApplication(AppComponent, {
  providers: [
    // One click with two listeners: one check, not two
    provideZoneChangeDetection({ eventCoalescing: true }),
  ],
});
