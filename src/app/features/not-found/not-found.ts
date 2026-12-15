import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EraRail } from '../../core/era-rail';

@Component({
  selector: 'app-not-found',
  imports: [EraRail, RouterLink],
  template: `
    <app-era-rail />
    <div class="page-wrap pt-8">
      <h1 tabindex="-1" class="text-4xl font-extrabold font-stretch-125%">Page not found</h1>
      <p class="mt-5 max-w-prose text-lg text-muted">
        There is nothing at this address. If you were looking for Angular 3, it was never released.
      </p>
      <p class="mt-8"><a class="text-lg underline" routerLink="/">Go to the timeline</a></p>
    </div>
  `,
})
export class NotFound {}
