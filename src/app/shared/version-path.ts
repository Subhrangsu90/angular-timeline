import { Component, computed, input } from '@angular/core';
import { VERSION_IDS, VersionId } from '../content/models';
import { findVersion } from '../content/versions';

/**
 * The versions that changed a topic, as squares on a line with one place for each version, oldest
 * on the left like the era rail. The gaps show the years in which nothing changed.
 */
@Component({
  selector: 'app-version-path',
  // A 1px gap keeps two neighbouring versions apart. On a phone a place is only 13 to 16px wide,
  // so the numbers are smaller and condensed there, and two digits still fit in one place.
  template: `
    <span class="sr-only">Changed in {{ spoken() }}</span>
    <span
      class="relative grid items-center gap-x-px"
      aria-hidden="true"
      [style.grid-template-columns]="columns"
    >
      <span class="absolute inset-x-0 top-1/2 h-px bg-line-strong"></span>
      @for (place of places(); track place.id) {
        <span
          class="relative grid h-7.5 place-items-center bg-era-fill text-sm/none font-extrabold text-on-fill tabular-nums font-stretch-125% max-sm:h-6.5 max-sm:text-xs/none max-sm:font-stretch-62%"
          [attr.data-era]="place.era"
          [style.grid-column]="place.column"
          >{{ place.id }}</span
        >
      }
    </span>
  `,
  host: { class: 'block' },
})
export class VersionPath {
  /** Oldest first. A version can be there twice, when two steps belong to it. */
  readonly versions = input.required<readonly VersionId[]>();

  protected readonly columns = `repeat(${VERSION_IDS.length}, minmax(0, 1fr))`;

  protected readonly places = computed(() =>
    [...new Set(this.versions())].map((id) => ({
      id,
      era: findVersion(id)?.era,
      column: VERSION_IDS.indexOf(id) + 1,
    })),
  );

  /** For example “versions 2, 14, 15 and 19”. */
  protected readonly spoken = computed(() => {
    const ids = this.places().map(({ id }) => id);
    const last = ids.pop();
    return ids.length ? `versions ${ids.join(', ')} and ${last}` : `version ${last}`;
  });
}
