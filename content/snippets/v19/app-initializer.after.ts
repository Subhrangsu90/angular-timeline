import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
} from '@angular/core';

import { SettingsService } from './settings.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideAppInitializer(() =>
      inject(SettingsService).load(),
    ),
  ],
};
