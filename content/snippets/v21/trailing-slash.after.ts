import {
  LocationStrategy,
  TrailingSlashPathLocationStrategy,
} from '@angular/common';
import { ApplicationConfig } from '@angular/core';

// The address is now always /shop/ and never /shop.
export const appConfig: ApplicationConfig = {
  providers: [
    {
      provide: LocationStrategy,
      useClass: TrailingSlashPathLocationStrategy,
    },
  ],
};
