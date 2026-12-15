import { Tab, TabList, Tabs } from '@angular/aria/tabs';
import { Component, computed, input, signal } from '@angular/core';
import { Snippet } from '../content/snippet';
import { CodeViewer } from './code-viewer';

/**
 * Shows how code changed. Side by side on wide screens. A phone has no room for both, so there the
 * tabs of Angular Aria choose one, and the new code comes first.
 *
 * The blocks aren’t Aria tab panels on purpose: a tab panel that isn’t chosen is made inert, and on
 * a wide screen both blocks are on show, so one of them would be out of reach.
 */
@Component({
  selector: 'app-before-after',
  imports: [CodeViewer, Tab, TabList, Tabs],
  template: `
    @if (examples().length > 1) {
      <div ngTabs class="mb-2 sm:hidden">
        <div
          ngTabList
          class="flex gap-1"
          aria-label="Show the code"
          selectionMode="follow"
          [(selectedTab)]="shown"
        >
          @for (example of examples(); track example.label) {
            <div
              ngTab
              class="grid min-h-11 flex-1 cursor-pointer place-items-center rounded-md text-[15px]/5 font-semibold text-muted hover:bg-panel aria-selected:bg-era-soft aria-selected:text-era forced-colors:aria-selected:underline"
              [value]="example.label"
            >
              {{ example.label }}
            </div>
          }
        </div>
      </div>
    }
    <div class="grid gap-4" [class.lg:grid-cols-2]="examples().length > 1">
      @for (example of examples(); track example.label) {
        <app-code-viewer
          class="block min-w-0"
          [class.max-sm:hidden]="examples().length > 1 && shown() !== example.label"
          [snippet]="example.snippet"
          [caption]="example.label"
          [label]="example.label + ': ' + title()"
        />
      }
    </div>
  `,
})
export class BeforeAfter {
  /** What the code is about. Added to the label of each block. */
  readonly title = input.required<string>();
  readonly before = input<Snippet>();
  readonly after = input.required<Snippet>();

  /** The tab that is chosen. Only matters on a phone. */
  protected readonly shown = signal<string | undefined>('After');

  protected readonly examples = computed(() => {
    const before = this.before();
    const after = this.after();
    return before
      ? [
          { label: 'Before', snippet: before },
          { label: 'After', snippet: after },
        ]
      : [{ label: 'Example', snippet: after }];
  });
}
