import { Component, computed, input, model } from '@angular/core';
import { Feature } from '../../content/models';
import { Snippet } from '../../content/snippet';
import { count } from '../../shared/count';
import { FeatureSection } from './feature-section';

/**
 * The features of one part of Angular, which open and close together. Built on `<details>`, so it
 * works without script and the browser's find can open it.
 */
@Component({
  selector: 'app-feature-group',
  imports: [FeatureSection],
  template: `
    <details
      #details
      class="group border-t border-line"
      [attr.open]="open() ? '' : null"
      (toggle)="open.set(details.open)"
    >
      <summary
        class="flex min-h-15 summary-plain items-center gap-3 px-3 text-lg/6 font-bold hover:bg-panel max-sm:px-0 motion-safe:transition-colors motion-safe:duration-120"
      >
        <svg
          class="icon text-muted group-open:rotate-180 motion-safe:transition-transform motion-safe:duration-160"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="m5 8 5 5 5-5" />
        </svg>
        {{ name() }}
        <span class="ml-auto text-sm font-normal whitespace-nowrap text-muted">{{ size() }}</span>
      </summary>

      <div class="px-3 pt-2 pb-10 max-sm:px-0 max-sm:pb-8">
        @for (feature of features(); track feature.id; let first = $first) {
          <app-feature-section
            class="block"
            [class]="first ? '' : 'mt-10 border-t border-line pt-2'"
            [feature]="feature"
            [snippets]="snippets()"
          />
        }
      </div>
    </details>
  `,
})
export class FeatureGroup {
  readonly name = input.required<string>();
  readonly features = input.required<readonly Feature[]>();
  readonly snippets = input.required<Readonly<Record<string, Snippet>>>();
  /** Follows the reader, and the page opens it for a link to one of its features. */
  readonly open = model(false);

  protected readonly size = computed(() => count(this.features().length, 'feature'));
}
