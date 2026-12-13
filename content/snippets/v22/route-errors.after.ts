import { ApplicationConfig } from '@angular/core';
import {
  provideRouter,
  withErrorBoundaries,
} from '@angular/router';
import { ProductError } from './product-error';
import { ProductPage } from './product-page';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(
      [
        {
          path: 'products/:id',
          component: ProductPage,
          errorComponent: ProductError,
        },
      ],
      withErrorBoundaries(),
    ),
  ],
};
