import {
  ApplicationConfig,
  inject,
  provideExperimentalWebMcpTools,
} from '@angular/core';
import { CartStore } from './cart-store';

export const appConfig: ApplicationConfig = {
  providers: [
    provideExperimentalWebMcpTools([
      {
        name: 'readCart',
        description: 'Lists the items in the cart.',
        execute: () => {
          const items = inject(CartStore).items();
          return {
            content: [{ type: 'text', text: items.join(', ') }],
          };
        },
      },
    ]),
  ],
};
