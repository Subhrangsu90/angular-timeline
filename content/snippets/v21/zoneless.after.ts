import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';

// No Zone.js, and nothing to set up.
export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners()],
};
