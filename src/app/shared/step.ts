import { Component, computed, input } from '@angular/core';
import { VersionId } from '../content/models';
import { findVersion } from '../content/versions';

/**
 * One step in the story of a topic, or in an upgrade: the number of its version, in the colour of
 * its era, next to what changed. The number is a version, never a count of steps.
 *
 * The number is hidden from screen readers, so the content must name the version in a heading.
 */
@Component({
  selector: 'li[app-step]',
  template: `
    <span
      class="text-[40px]/none font-black tracking-[-0.02em] text-era tabular-nums font-stretch-125%"
      aria-hidden="true"
      >{{ version() }}</span
    >
    <div class="min-w-0"><ng-content /></div>
  `,
  host: {
    class:
      'grid grid-cols-[84px_minmax(0,1fr)] gap-x-6 border-t border-line py-9 max-sm:grid-cols-1 max-sm:gap-y-2.5 max-sm:py-7',
    '[attr.data-era]': 'era()',
  },
})
export class Step {
  readonly version = input.required<VersionId>();

  protected readonly era = computed(() => findVersion(this.version())?.era);
}
