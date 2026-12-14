import {
  provideRouter,
  withRouterConfig,
} from '@angular/router';

import { routes } from './app.routes';

export const appConfig = {
  providers: [
    provideRouter(
      routes,
      // Every link keeps the query parameters.
      withRouterConfig({
        defaultQueryParamsHandling: 'merge',
      }),
    ),
  ],
};
