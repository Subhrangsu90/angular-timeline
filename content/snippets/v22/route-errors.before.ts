import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { ProductPage } from './product-page';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter([
      { path: 'products/:id', component: ProductPage },
    ]),
  ],
};
