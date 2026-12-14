import { Component, input } from '@angular/core';
import { Change } from '../content/models';
import { Prose } from './prose';

/** Breaking changes or deprecations, each with what to do instead. */
@Component({
  selector: 'app-change-list',
  imports: [Prose],
  template: `
    <ul class="grid gap-x-10 gap-y-6 md:grid-cols-2">
      @for (change of changes(); track change.title) {
        <li class="min-w-0">
          <h3 class="font-semibold" [attr.aria-level]="level()">
            <app-prose [text]="change.title" />
          </h3>
          <p class="mt-1 max-w-prose"><app-prose [text]="change.detail" /></p>
          @if (change.replacement; as replacement) {
            <p class="mt-1 max-w-prose"><app-prose [text]="replacement" /></p>
          }
        </li>
      }
    </ul>
  `,
})
export class ChangeList {
  readonly changes = input.required<readonly Change[]>();
  /** The level of the headings, if the list sits below a heading that isn’t an h2. */
  readonly level = input<number>();
}
