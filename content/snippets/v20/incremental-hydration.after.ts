// app.config.ts
import { ApplicationConfig } from '@angular/core';
import {
  provideClientHydration,
  withI18nSupport,
  withIncrementalHydration,
} from '@angular/platform-browser';

// A template can now use @defer (hydrate on viewport).
export const appConfig: ApplicationConfig = {
  providers: [
    provideClientHydration(
      withIncrementalHydration(),
      withI18nSupport(),
    ),
  ],
};
