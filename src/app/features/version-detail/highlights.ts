import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Feature } from '../../content/models';
import { FeatureStatus } from '../../shared/feature-status';
import { Prose } from '../../shared/prose';

/**
 * The first sentences of a text. A sentence ends with `.`, `!` or `?` and a space. Code between
 * backticks never ends one, so `a.b` or `1.x` stay whole.
 */
export function firstSentences(text: string, count: number): string {
  let inCode = false;
  let found = 0;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '`') {
      inCode = !inCode;
    } else if (!inCode && '.!?'.includes(char) && text[i + 1] === ' ' && ++found === count) {
      return text.slice(0, i + 1);
    }
  }
  return text;
}

/** The three changes to know in a release. Each title links to the full feature below. */
@Component({
  selector: 'app-highlights',
  imports: [FeatureStatus, Prose, RouterLink],
  template: `
    <ul class="grid gap-8 sm:grid-cols-3 max-sm:gap-6">
      @for (item of items(); track item.feature.id) {
        <li class="flex flex-col items-start gap-2.5 border-t-4 border-era-fill pt-4">
          <h3 class="type-subheading">
            <a class="underline" [routerLink]="[]" [fragment]="item.feature.id">{{
              item.feature.title
            }}</a>
          </h3>
          <app-feature-status [status]="item.feature" />
          <p class="text-[15px]/6 text-muted"><app-prose [text]="item.lead" /></p>
        </li>
      }
    </ul>
  `,
})
export class Highlights {
  readonly features = input.required<readonly Feature[]>();

  protected readonly items = computed(() =>
    this.features().map((feature) => ({ feature, lead: firstSentences(feature.what, 2) })),
  );
}
