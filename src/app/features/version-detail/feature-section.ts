import { Component, computed, input } from '@angular/core';
import { Feature } from '../../content/models';
import { Snippet } from '../../content/snippet';
import { BeforeAfter } from '../../shared/before-after';
import { Prose } from '../../shared/prose';
import { SourceList } from '../../shared/source-list';
import { StabilityBadge } from '../../shared/stability-badge';

/** One feature: what it is, why it was added, and how the code changed. */
@Component({
  selector: 'app-feature-section',
  imports: [BeforeAfter, Prose, SourceList, StabilityBadge],
  template: `
    <section [attr.aria-labelledby]="feature().id">
      <!--
        Focusable, so a link to the feature also moves keyboard focus here. The padding leaves room
        above the text after the jump.
      -->
      <h3 class="pt-6 text-2xl font-bold" tabindex="-1" [id]="feature().id">
        {{ feature().title }}
      </h3>
      <p class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
        <app-stability-badge [stability]="feature().stability" [since]="feature().since" />
        @if (later(); as later) {
          <span class="text-sm text-muted">{{ later }}</span>
        }
      </p>

      <p class="mt-4 max-w-prose"><app-prose [text]="feature().what" /></p>
      <h4 class="mt-5 font-semibold">Why it was added</h4>
      <p class="mt-1 max-w-prose"><app-prose [text]="feature().why" /></p>

      <app-before-after
        class="mt-6 block"
        [title]="feature().title"
        [before]="before()"
        [after]="after()"
      />

      <div class="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <h4 class="font-semibold">Sources</h4>
        <app-source-list class="text-muted" [sources]="feature().sources" />
      </div>
    </section>
  `,
})
export class FeatureSection {
  readonly feature = input.required<Feature>();
  readonly snippets = input.required<Readonly<Record<string, Snippet>>>();

  /** What became of a feature that wasn’t stable when it arrived. */
  protected readonly later = computed(() => {
    const { stability, later } = this.feature();
    if (later) {
      return later.stability === 'stable'
        ? `Stable since ${later.since}`
        : `Removed in ${later.since}`;
    }
    return stability === 'stable' ? '' : 'Not stable yet';
  });

  protected readonly before = computed(() => {
    const id = this.feature().before;
    return id ? this.snippets()[id] : undefined;
  });
  protected readonly after = computed(() => this.snippets()[this.feature().after]);
}
