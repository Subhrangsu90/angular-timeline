import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig } from '@angular/core';

export const appConfig: ApplicationConfig = {
  // Without this line, inject(HttpClient) failed.
  providers: [provideHttpClient()],
};
