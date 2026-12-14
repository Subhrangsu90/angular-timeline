import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SearchEntry } from '../../content/models';
import { Prose } from '../../shared/prose';
import { StabilityBadge } from '../../shared/stability-badge';
import { SearchResult } from './search';

const changeLabels: Partial<Record<SearchEntry['kind'], string>> = {
  'breaking-change': 'Breaking change',
  deprecation: 'Deprecated',
};

/** What the search found in one version. Each link opens the right place on the version page. */
@Component({
  selector: 'app-result-list',
  imports: [Prose, RouterLink, StabilityBadge],
  template: `
    <ul class="space-y-2">
      @for (result of results(); track result.entry) {
        <li class="flex flex-wrap items-center gap-x-3 gap-y-1">
          <a
            class="min-w-0 underline"
            [routerLink]="['/version', result.entry.version]"
            [fragment]="result.entry.anchor"
            ><app-prose [text]="result.entry.title"
          /></a>
          @if (changeLabels[result.entry.kind]; as label) {
            <span class="text-sm font-semibold text-muted">{{ label }}</span>
          } @else if (result.entry.stability; as stability) {
            @if (stability !== 'stable') {
              <app-stability-badge [stability]="stability" [since]="result.entry.since" />
            }
          }
          @if (result.mentions.length) {
            <span class="min-w-0 text-sm wrap-break-word text-muted">
              Mentions {{ result.mentions.join(', ') }}
            </span>
          }
        </li>
      }
    </ul>
  `,
})
export class ResultList {
  readonly results = input.required<readonly SearchResult[]>();

  protected readonly changeLabels = changeLabels;
}
