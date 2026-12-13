import { Component, computed, input } from '@angular/core';
import { Stability } from '../content/models';

const labels: Record<Stability, string> = {
  experimental: 'Experimental',
  preview: 'Developer preview',
  stable: 'Stable',
  deprecated: 'Deprecated',
  removed: 'Removed',
};

/**
 * Says how finished a feature was in a given release. Filled means stable, outlined means a preview,
 * and dashed means experimental.
 */
@Component({
  selector: 'app-stability-badge',
  template: `{{ label() }}`,
  host: {
    class: 'inline-block rounded-full border border-era px-3 py-0.5 text-sm font-semibold',
    '[class.bg-era]': 'isStable()',
    '[class.text-ground]': 'isStable()',
    '[class.text-era]': '!isStable()',
    '[class.border-dashed]': "stability() === 'experimental'",
  },
})
export class StabilityBadge {
  readonly stability = input.required<Stability>();
  /** Adds the release to the text, for example “Stable in 17”. */
  readonly since = input<string>();

  protected readonly label = computed(() => {
    const label = labels[this.stability()];
    const since = this.since();
    return since ? `${label} in ${since}` : label;
  });
  protected readonly isStable = computed(() => this.stability() === 'stable');
}
