import { Component, computed, input } from '@angular/core';
import { Snippet } from '../content/snippet';
import { CodeViewer } from './code-viewer';

/** Shows how code changed: side by side on wide screens, one above the other on narrow ones. */
@Component({
  selector: 'app-before-after',
  imports: [CodeViewer],
  template: `
    <div class="grid gap-5" [class.lg:grid-cols-2]="examples().length > 1">
      @for (example of examples(); track example.label) {
        <figure class="flex min-w-0 flex-col">
          <figcaption class="mb-2 font-semibold">{{ example.label }}</figcaption>
          <app-code-viewer
            class="block grow"
            [snippet]="example.snippet"
            [label]="example.label + ': ' + title()"
          />
        </figure>
      }
    </div>
  `,
})
export class BeforeAfter {
  /** What the code is about. Added to the label of each block. */
  readonly title = input.required<string>();
  readonly before = input<Snippet>();
  readonly after = input.required<Snippet>();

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
