import { isPlatformBrowser } from '@angular/common';
import { Component, computed, inject, input, PLATFORM_ID, resource } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { VERSION_IDS, VersionId } from '../../content/models';
import { loadDetails } from '../../content/version-content';
import { findVersion, versionName } from '../../content/versions';
import { EraRail } from '../../core/era-rail';
import { Command } from '../../shared/command';
import { count } from '../../shared/count';
import { FeatureStatus } from '../../shared/feature-status';
import { Prose } from '../../shared/prose';
import { Select, SelectOption } from '../../shared/select';
import { Step } from '../../shared/step';
import { ChangesByVersion } from './changes-by-version';
import { groupFeatures, readRange, startFrom, VersionRange, versionsIn } from './comparison';

const toOption = (id: VersionId): SelectOption<VersionId> => ({
  value: id,
  label: versionName(id),
});

@Component({
  selector: 'app-compare',
  imports: [ChangesByVersion, Command, EraRail, FeatureStatus, Prose, RouterLink, Select, Step],
  templateUrl: './compare.html',
})
export class Compare {
  /** From the query string, so a comparison can be shared. */
  readonly from = input<unknown>();
  readonly to = input<unknown>();

  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  /** The address is the only place that holds the choice. */
  protected readonly range = computed(() => readRange(this.from(), this.to()));

  protected readonly startOptions = VERSION_IDS.slice(0, -1).map(toOption);
  protected readonly endOptions = computed(() =>
    VERSION_IDS.slice(VERSION_IDS.indexOf(this.range().from) + 1).map(toOption),
  );

  protected readonly details = resource({
    // The server doesn’t know the query string, so it would load the wrong versions.
    params: () => (this.isBrowser ? versionsIn(this.range()) : undefined),
    loader: ({ params }) => loadDetails(params),
  });
  private readonly versions = computed(() =>
    this.details.hasValue() ? this.details.value() : undefined,
  );

  protected readonly comparison = computed(() => {
    const versions = this.versions();
    return (
      versions && {
        upgrades: versions.map(({ id, upgrade }) => ({ version: id, ...upgrade })),
        breakingChanges: versions
          .map(({ id, breakingChanges }) => ({ version: id, changes: breakingChanges }))
          .filter(({ changes }) => changes.length),
        deprecations: versions
          .map(({ id, deprecations }) => ({ version: id, changes: deprecations }))
          .filter(({ changes }) => changes.length),
        categories: groupFeatures(versions),
      }
    );
  });

  protected readonly status = computed(() => {
    if (this.details.error()) {
      return 'The comparison couldn’t be loaded. Check your connection, then try again.';
    }
    const versions = this.versions();
    if (!versions) {
      return 'Loading…';
    }
    const { from, to } = this.range();
    const sum = (sizes: number[]) => sizes.reduce((total, size) => total + size, 0);
    const features = sum(versions.map(({ features }) => features.length));
    const breaking = sum(versions.map(({ breakingChanges }) => breakingChanges.length));
    const deprecated = sum(versions.map(({ deprecations }) => deprecations.length));
    return (
      `From ${versionName(from)} to ${versionName(to)}: ${count(features, 'new feature')}, ` +
      `${count(breaking, 'breaking change')} and ${count(deprecated, 'deprecation')}.`
    );
  });

  protected readonly findVersion = findVersion;
  protected readonly versionName = versionName;

  protected chooseStart(value: VersionId): void {
    this.choose(startFrom(this.range(), value));
  }

  protected chooseEnd(value: VersionId): void {
    this.choose({ from: this.range().from, to: value });
  }

  private choose(queryParams: VersionRange): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams,
      replaceUrl: true,
      scroll: 'manual',
    });
  }
}
