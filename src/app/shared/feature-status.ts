import { Component, computed, input } from '@angular/core';
import { FeatureStatus as Status } from '../content/models';
import { StabilityBadge } from './stability-badge';

/** How finished a feature was when it arrived, and what became of it. */
@Component({
  selector: 'app-feature-status',
  imports: [StabilityBadge],
  template: `
    <app-stability-badge [stability]="status().stability" [since]="status().since" />
    @if (later(); as later) {
      <span class="text-sm text-muted">{{ later }}</span>
    }
  `,
  host: { class: 'inline-flex flex-wrap items-center gap-x-3 gap-y-1' },
})
export class FeatureStatus {
  readonly status = input.required<Status>();

  protected readonly later = computed(() => {
    const { stability, later } = this.status();
    if (later) {
      return later.stability === 'stable'
        ? `Stable since ${later.since}`
        : `Removed in ${later.since}`;
    }
    return stability === 'stable' ? '' : 'Not stable yet';
  });
}
