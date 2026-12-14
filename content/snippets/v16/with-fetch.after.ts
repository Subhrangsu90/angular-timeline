import {
  provideHttpClient,
  withFetch,
} from '@angular/common/http';
import { ApplicationConfig } from '@angular/core';

export const appConfig: ApplicationConfig = {
  // HttpClient uses fetch().
  providers: [provideHttpClient(withFetch())],
};
