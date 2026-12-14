// app.config.ts
import {
  ApplicationConfig,
  provideZonelessChangeDetection,
} from '@angular/core';

// Take "zone.js" out of angular.json, then run
// npm uninstall zone.js
export const appConfig: ApplicationConfig = {
  providers: [provideZonelessChangeDetection()],
};
