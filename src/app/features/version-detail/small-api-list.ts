import { Component, input } from '@angular/core';
import { SmallApi } from '../../content/models';
import { Prose } from '../../shared/prose';
import { StabilityBadge } from '../../shared/stability-badge';

/** Experimental and preview APIs that need one line instead of a whole section. */
@Component({
  selector: 'app-small-api-list',
  imports: [Prose, StabilityBadge],
  template: `
    <ul class="grid gap-x-10 gap-y-6 md:grid-cols-2">
      @for (api of apis(); track api.title) {
        <li class="min-w-0">
          <h3 class="font-semibold"><app-prose [text]="api.title" /></h3>
          <p class="mt-1 max-w-prose"><app-prose [text]="api.detail" /></p>
          <app-stability-badge class="mt-2" [stability]="api.stability" [since]="api.since" />
        </li>
      }
    </ul>
  `,
})
export class SmallApiList {
  readonly apis = input.required<readonly SmallApi[]>();
}
