// app.config.ts
import {
  ApplicationConfig,
  provideZoneChangeDetection,
} from '@angular/core';

// angular.json also has "polyfills": ["zone.js"].
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
  ],
};
