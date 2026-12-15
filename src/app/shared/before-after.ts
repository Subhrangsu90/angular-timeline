import { Component, computed, input, signal } from '@angular/core';
import { Snippet } from '../content/snippet';
import { CodeViewer } from './code-viewer';

type Label = 'Before' | 'After' | 'Example';

let nextId = 0;

/**
 * Shows how code changed. Side by side on wide screens. A phone has no room for both, so there two
 * tabs choose one, and the new code comes first.
 */
@Component({
  selector: 'app-before-after',
  imports: [CodeViewer],
  template: `
    @if (examples().length > 1) {
      <fieldset class="mb-2 flex gap-1 sm:hidden">
        <legend class="sr-only">Show the code</legend>
        @for (example of examples(); track example.label) {
          <label
            class="grid min-h-11 flex-1 cursor-pointer place-items-center rounded-md text-[15px]/5 font-semibold text-muted has-checked:bg-era-soft has-checked:text-era has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus"
          >
            <input
              type="radio"
              class="sr-only"
              [name]="name"
              [value]="example.label"
              [checked]="shown() === example.label"
              (change)="shown.set(example.label)"
            />
            {{ example.label }}
          </label>
        }
      </fieldset>
    }
    <div class="grid gap-4" [class.lg:grid-cols-2]="examples().length > 1">
      @for (example of examples(); track example.label) {
        <app-code-viewer
          class="block min-w-0"
          [class.max-sm:hidden]="shown() !== example.label"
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

  /** Only matters on a phone. */
  protected readonly shown = signal<Label>('After');
  /** Each pair of tabs needs a name of its own. */
  protected readonly name = `code-${nextId++}`;

  protected readonly examples = computed((): { label: Label; snippet: Snippet }[] => {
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
