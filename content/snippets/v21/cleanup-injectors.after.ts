import { ApplicationConfig } from '@angular/core';
import {
  provideRouter,
  withExperimentalAutoCleanupInjectors,
} from '@angular/router';
import { routes } from './app.routes';

// A service in the "providers" of a route now goes away
// when the user leaves that route.
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(
      routes,
      withExperimentalAutoCleanupInjectors(),
    ),
  ],
};
