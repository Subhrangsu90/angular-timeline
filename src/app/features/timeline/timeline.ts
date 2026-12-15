import { DatePipe } from '@angular/common';
import { Component, computed, effect, inject, input, linkedSignal, resource } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { versionCounts } from '../../content/generated/version-counts';
import { ERAS, VERSIONS, versionName } from '../../content/versions';
import { EraRail } from '../../core/era-rail';
import { count } from '../../shared/count';
import { FilterBar } from './filter-bar';
import { ResultList } from './result-list';
import {
  describeNothingFound,
  isFiltered,
  isSameFilter,
  QueryValue,
  readFilter,
  search,
  TimelineFilter,
  toQueryParams,
} from './search';

const NEWEST_ERAS = [...ERAS].reverse();
const NEWEST_VERSIONS = [...VERSIONS].reverse().map((version) => {
  const { features, breakingChanges } = versionCounts[version.id];
  return {
    ...version,
    counts: `${count(features, 'feature')}, ${count(breakingChanges, 'breaking change')}`,
  };
});

@Component({
  selector: 'app-timeline',
  imports: [DatePipe, EraRail, FilterBar, ResultList, RouterLink],
  templateUrl: './timeline.html',
})
export class Timeline {
  /** From the query string, so a search can be shared and survives the Back button. */
  readonly q = input<QueryValue>();
  readonly category = input<QueryValue>();
  readonly unstable = input<QueryValue>();

  private readonly urlFilter = computed(() =>
    readFilter(this.q(), this.category(), this.unstable()),
  );

  /** Follows the address, but keeps details the address doesn’t have, such as a final space. */
  protected readonly filter = linkedSignal<TimelineFilter, TimelineFilter>({
    source: this.urlFilter,
    computation: (urlFilter, previous) =>
      previous && isSameFilter(urlFilter, previous.value) ? previous.value : urlFilter,
  });
  protected readonly isFiltered = computed(() => isFiltered(this.filter()));

  /** The index is loaded when somebody searches, because most visits don’t need it. */
  protected readonly index = resource({
    params: () => this.isFiltered() || undefined,
    loader: () =>
      import('../../content/generated/search-index').then(({ searchIndex }) => searchIndex),
  });

  /** Undefined while there is nothing to filter or the index isn’t there yet. */
  private readonly results = computed(() =>
    this.isFiltered() && this.index.hasValue()
      ? search(this.index.value(), this.filter())
      : undefined,
  );

  /** Newest first, because most visitors want to know about recent releases. */
  protected readonly eras = computed(() => {
    const results = this.results();
    return NEWEST_ERAS.map((era) => ({
      ...era,
      versions: NEWEST_VERSIONS.filter((version) => version.era === era.id)
        .map((version) => ({ ...version, results: results?.get(version.id) }))
        .filter((version) => !results || version.results),
    })).filter(({ versions }) => versions.length);
  });

  /** Only once the search has run, so the message doesn’t flash while the index loads. */
  protected readonly nothingFound = computed(() =>
    this.results()?.size === 0 ? describeNothingFound(this.filter()) : undefined,
  );

  protected readonly status = computed(() => {
    if (!this.isFiltered()) {
      return '';
    }
    if (this.index.error()) {
      return 'The search couldn’t be loaded. Check your connection, then try again.';
    }
    const results = this.results();
    if (!results) {
      return 'Searching…';
    }
    const nothingFound = this.nothingFound();
    if (nothingFound) {
      return `${nothingFound.title}. ${nothingFound.hint}`;
    }
    const total = [...results.values()].reduce((sum, { length }) => sum + length, 0);
    const versions = count(results.size, 'version');
    return total ? `${count(total, 'result')} in ${versions}` : versions;
  });

  protected readonly latest = VERSIONS[VERSIONS.length - 1];
  protected readonly versionName = versionName;

  constructor() {
    const router = inject(Router);
    const route = inject(ActivatedRoute);

    // Writes the filter to the address. Replacing the entry keeps the browser history short.
    effect(() => {
      const filter = this.filter();
      if (!isSameFilter(filter, this.urlFilter())) {
        void router.navigate([], {
          relativeTo: route,
          queryParams: toQueryParams(filter),
          replaceUrl: true,
          scroll: 'manual',
        });
      }
    });
  }
}
