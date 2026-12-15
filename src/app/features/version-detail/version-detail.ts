import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CATEGORIES } from '../../content/categories';
import { Category, Feature } from '../../content/models';
import { VersionContent } from '../../content/version-content';
import { ERAS, findVersion, neighboursOf, versionName } from '../../content/versions';
import { EraRail } from '../../core/era-rail';
import { ChangeList } from '../../shared/change-list';
import { Command } from '../../shared/command';
import { Prose } from '../../shared/prose';
import { SourceList } from '../../shared/source-list';
import { Contents, PageSection, watchCurrentSection } from './contents';
import { FeatureGroup } from './feature-group';
import { Highlights } from './highlights';
import { SmallApiList } from './small-api-list';

interface Group {
  readonly id: Category;
  readonly name: string;
  readonly features: readonly Feature[];
}

@Component({
  selector: 'app-version-detail',
  imports: [
    ChangeList,
    Command,
    Contents,
    DatePipe,
    EraRail,
    FeatureGroup,
    Highlights,
    NgTemplateOutlet,
    Prose,
    RouterLink,
    SmallApiList,
    SourceList,
  ],
  templateUrl: './version-detail.html',
  host: { class: 'block' },
})
export class VersionDetail {
  /** From the route. The route guard only lets known IDs through. */
  readonly id = input.required<string>();
  /** From the route resolver. It is null while the full story isn’t written. */
  readonly content = input<VersionContent | null>(null);

  private readonly fragment = toSignal(inject(ActivatedRoute).fragment);

  /** The first five breaking changes, or all of them when a link points to them. */
  protected readonly breakingLimit = computed(() =>
    this.fragment() === 'breaking-changes' ? null : 5,
  );

  protected readonly versionName = versionName;
  protected readonly version = computed(() => findVersion(this.id()));
  protected readonly era = computed(() => ERAS.find(({ id }) => id === this.version()?.era));
  protected readonly neighbours = computed(() => neighboursOf(this.id()));

  protected readonly hasUnstableFeatures = computed(() =>
    this.content()?.detail.features.some(({ stability }) => stability !== 'stable'),
  );

  protected readonly highlights = computed(() => {
    const detail = this.content()?.detail;
    return (detail?.highlights ?? [])
      .map((id) => detail?.features.find((feature) => feature.id === id))
      .filter((feature) => feature !== undefined);
  });

  /** The features by part of Angular, so 36 features become ten lines. */
  protected readonly groups = computed<readonly Group[]>(() => {
    const features = this.content()?.detail.features ?? [];
    return CATEGORIES.map(({ id, name }) => ({
      id,
      name,
      features: features.filter(({ category }) => category === id),
    })).filter(({ features }) => features.length);
  });

  /**
   * A new version opens its first group. A link to a feature also opens the group around it, so
   * the router can scroll to it. Everything else follows the reader.
   */
  protected readonly openGroups = linkedSignal<
    { groups: readonly Group[]; target?: string },
    ReadonlySet<Category>
  >({
    source: () => ({ groups: this.groups(), target: this.fragment() ?? undefined }),
    computation: ({ groups, target }, previous) => {
      const open = new Set(
        previous?.source.groups === groups
          ? previous.value
          : groups.slice(0, 1).map(({ id }) => id),
      );
      const targetGroup = groups.find(({ features }) => features.some(({ id }) => id === target));
      if (targetGroup) {
        open.add(targetGroup.id);
      }
      return open;
    },
  });

  /** In page order. The IDs belong to the headings, which links already use. */
  protected readonly sections = computed<readonly PageSection[]>(() => {
    const detail = this.content()?.detail;
    if (!detail) {
      return [];
    }
    const optional = (id: string, title: string, items: readonly unknown[]) =>
      items.length ? [{ id, title, count: items.length }] : [];
    return [
      { id: 'background', title: 'Before this release' },
      { id: 'highlights', title: 'Highlights' },
      { id: 'whats-new', title: 'All features', count: detail.features.length },
      ...optional('small-apis', 'Smaller unstable APIs', detail.smallApis),
      ...optional('breaking-changes', 'Breaking changes', detail.breakingChanges),
      ...optional('deprecations', 'Deprecated', detail.deprecations),
      { id: 'upgrade', title: 'How to upgrade' },
      { id: 'sources', title: 'Sources' },
    ];
  });

  protected readonly currentSection = watchCurrentSection(
    computed(() => this.sections().map(({ id }) => id)),
  );

  protected setGroupOpen(id: Category, open: boolean): void {
    this.openGroups.update((groups) => {
      const next = new Set(groups);
      if (open) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
  }
}
