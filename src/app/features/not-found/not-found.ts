import { Component, inject, RESPONSE_INIT } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <h1 tabindex="-1" class="text-4xl font-extrabold font-stretch-125%">Page not found</h1>
    <p class="mt-5 max-w-prose text-lg text-muted">
      There is nothing at this address. If you were looking for Angular 3, it was never released.
    </p>
    <p class="mt-8"><a class="text-lg underline" routerLink="/">Go to the timeline</a></p>
  `,
})
export class NotFound {
  constructor() {
    // Only set while rendering on the server. Covers unknown version and topic IDs too.
    const response = inject(RESPONSE_INIT, { optional: true });
    if (response) {
      response.status = 404;
    }
  }
}
