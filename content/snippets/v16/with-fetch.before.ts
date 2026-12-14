import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig } from '@angular/core';

export const appConfig: ApplicationConfig = {
  // HttpClient uses XMLHttpRequest.
  providers: [provideHttpClient()],
};
