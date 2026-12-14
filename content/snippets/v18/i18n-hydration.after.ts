import {
  provideClientHydration,
  withI18nSupport,
} from '@angular/platform-browser';
import { ApplicationConfig } from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [provideClientHydration(withI18nSupport())],
};
