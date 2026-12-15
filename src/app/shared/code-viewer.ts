import { Component, computed, input } from '@angular/core';
import { Snippet, Token } from '../content/snippet';
import { CopyButton } from './copy-button';

const lineBreak: Token = ['plain', '\n'];

/**
 * Shows highlighted code under a caption, with a button that copies the code without the caption.
 * Long lines scroll inside the block, so it can take focus to be scrolled with the keyboard.
 *
 * A page can have thousands of tokens, and they never change. `hydrate never` leaves the ones from
 * the server as they are, which makes long pages ready much sooner. After a click inside the app
 * there is nothing from the server: then the plain text is there at once, and the colours follow.
 * Both have the same size, so nothing moves.
 *
 * The browser also skips the layout of code that isn’t on the screen. It knows the exact size from the
 * number of columns and lines, so the page keeps its height and links still jump to the right place.
 */
@Component({
  selector: 'app-code-viewer',
  imports: [CopyButton],
  // Whitespace inside <pre> is shown, so the code element is written without any.
  // The figure doesn’t hide what overflows, so the focus ring of the button isn’t cut off.
  template: `
    <figure class="flex h-full min-w-0 flex-col rounded-lg bg-panel">
      <figcaption
        class="flex items-center justify-between gap-2 pt-1 pr-1 pl-4.5 text-[15px]/5 font-semibold"
      >
        {{ caption() }}
        <app-copy-button label="Copy the code" [text]="text()" />
      </figcaption>
      <pre
        class="grow overflow-x-auto rounded-b-lg px-4.5 pt-1 pb-4.5 font-mono text-sm/[23px] focus-visible:-outline-offset-3"
        tabindex="0"
        role="group"
        [attr.aria-label]="label()"
      ><code class="block w-max [content-visibility:auto]" [style.contain-intrinsic-size]="size()">@defer (on immediate; hydrate never) {@for (token of tokens(); track $index) {<span [class]="'tok-' + token[0]">{{ token[1] }}</span>}} @placeholder {{{ text() }}}</code></pre>
    </figure>
  `,
})
export class CodeViewer {
  readonly snippet = input.required<Snippet>();
  /** Shown above the code, for example “Before”. */
  readonly caption = input.required<string>();
  /** Describes the code to screen readers. */
  readonly label = input.required<string>();

  protected readonly tokens = computed(() =>
    this.snippet().lines.flatMap((line, i) => (i === 0 ? line : [lineBreak, ...line])),
  );
  protected readonly text = computed(() =>
    this.tokens()
      .map(([, text]) => text)
      .join(''),
  );
  protected readonly size = computed(() => {
    const lines = this.text().split('\n');
    return `${Math.max(...lines.map(({ length }) => length))}ch ${lines.length}lh`;
  });
}
