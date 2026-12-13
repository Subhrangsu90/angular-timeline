import { Component, computed, input } from '@angular/core';
import { Snippet, Token } from '../content/snippet';

const lineBreak: Token = ['plain', '\n'];

/**
 * Shows highlighted code. Long lines scroll inside the block, so it can take focus to be scrolled
 * with the keyboard.
 */
@Component({
  selector: 'app-code-viewer',
  // Whitespace inside <pre> is shown, so the code element is written without any.
  template: `
    <pre
      class="h-full overflow-x-auto rounded-2xl bg-panel p-4 font-mono text-sm leading-relaxed sm:p-5"
      tabindex="0"
      role="group"
      [attr.aria-label]="label()"
    ><code>@for (token of tokens(); track $index) {<span [class]="'tok-' + token[0]">{{ token[1] }}</span>}</code></pre>
  `,
})
export class CodeViewer {
  readonly snippet = input.required<Snippet>();
  /** Describes the code to screen readers. */
  readonly label = input.required<string>();

  protected readonly tokens = computed(() =>
    this.snippet().lines.flatMap((line, i) => (i === 0 ? line : [lineBreak, ...line])),
  );
}
