import { ApplicationConfig } from '@angular/core';
import {
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';

// `ng new shop --ssr` writes this for you.
export const appConfig: ApplicationConfig = {
  providers: [provideClientHydration(withEventReplay())],
};
