import {
  provideClientHydration,
} from '@angular/platform-browser';
import { ApplicationConfig } from '@angular/core';

export const appConfig: ApplicationConfig = {
  // A component with i18n in its template
  // is still built a second time in the browser.
  providers: [provideClientHydration()],
};
