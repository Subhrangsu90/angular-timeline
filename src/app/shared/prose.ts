import { Component, computed, input } from '@angular/core';

/** Shows a line of content text, with the parts between backticks as code. */
@Component({
  selector: 'app-prose',
  template: `
    @for (part of parts(); track $index) {
      @if ($odd) {
        <code class="font-mono text-[0.9em] wrap-break-word">{{ part }}</code>
      } @else {
        <ng-container>{{ part }}</ng-container>
      }
    }
  `,
})
export class Prose {
  readonly text = input.required<string>();

  /** Splitting on backticks puts plain text at even positions and code at odd ones. */
  protected readonly parts = computed(() => this.text().split('`'));
}
