import { DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VersionContent } from '../../content/version-content';
import { ERAS, findVersion, neighboursOf, versionName } from '../../content/versions';
import { Prose } from '../../shared/prose';
import { StabilityBadge } from '../../shared/stability-badge';
import { SourceList } from '../../shared/source-list';
import { SmallApiList } from './small-api-list';
import { ChangeList } from '../../shared/change-list';
import { FeatureSection } from './feature-section';

@Component({
  selector: 'app-version-detail',
  imports: [
    ChangeList,
    DatePipe,
    FeatureSection,
    Prose,
    RouterLink,
    SmallApiList,
    SourceList,
    StabilityBadge,
  ],
  templateUrl: './version-detail.html',
})
export class VersionDetail {
  /** From the route. The route guard only lets known IDs through. */
  readonly id = input.required<string>();
  /** From the route resolver. It is null while the full story isn’t written. */
  readonly content = input<VersionContent | null>(null);

  protected readonly hasUnstableFeatures = computed(() =>
    this.content()?.detail.features.some(({ stability }) => stability !== 'stable'),
  );

  protected readonly versionName = versionName;
  protected readonly version = computed(() => findVersion(this.id()));
  protected readonly era = computed(() => ERAS.find(({ id }) => id === this.version()?.era));
  protected readonly neighbours = computed(() => neighboursOf(this.id()));
}
