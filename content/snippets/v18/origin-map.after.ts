import {
  HTTP_TRANSFER_CACHE_ORIGIN_MAP,
} from '@angular/common/http';
import { ApplicationConfig } from '@angular/core';
import {
  provideServerRendering,
} from '@angular/platform-server';

// Only in the settings of the server
export const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(),
    {
      provide: HTTP_TRANSFER_CACHE_ORIGIN_MAP,
      useValue: {
        // Server address: address in the browser
        'http://api.local': 'https://api.example.com',
      },
    },
  ],
};
