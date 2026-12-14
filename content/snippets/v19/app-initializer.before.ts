import {
  APP_INITIALIZER,
  ApplicationConfig,
  inject,
} from '@angular/core';

import { SettingsService } from './settings.service';

export const appConfig: ApplicationConfig = {
  providers: [
    {
      provide: APP_INITIALIZER,
      multi: true,
      useFactory: () => {
        const settings = inject(SettingsService);
        return () => settings.load();
      },
    },
  ],
};
