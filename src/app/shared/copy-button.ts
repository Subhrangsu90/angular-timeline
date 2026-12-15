import { Component, DestroyRef, DOCUMENT, inject, input, signal } from '@angular/core';

/** How long the check mark stays, in milliseconds. */
const SHOWN_FOR = 1600;

/**
 * Copies a text, then shows a check mark for a moment. A status message tells screen readers
 * whether it worked, because a changed icon says nothing to them.
 */
@Component({
  selector: 'app-copy-button',
  template: `
    <button
      type="button"
      class="button size-11 px-0 hover:bg-ground"
      title="Copy"
      [attr.aria-label]="label()"
      (click)="copy()"
    >
      <svg class="icon" viewBox="0 0 20 20" aria-hidden="true">
        @if (result() === 'copied') {
          <path d="m4.5 10.5 3.5 3.5 7.5-8" />
        } @else {
          <rect x="7" y="7" width="9.5" height="9.5" rx="2" />
          <path d="M13 7V5.5a2 2 0 0 0-2-2H5.5a2 2 0 0 0-2 2V11a2 2 0 0 0 2 2H7" />
        }
      </svg>
    </button>
    <span class="sr-only" role="status">{{ messages[result()] }}</span>
  `,
  host: { class: 'flex shrink-0' },
})
export class CopyButton {
  readonly text = input.required<string>();
  /** Says what is copied, for example “Copy the command”. */
  readonly label = input.required<string>();

  protected readonly result = signal<'none' | 'copied' | 'failed'>('none');
  protected readonly messages = {
    none: '',
    copied: 'Copied',
    failed: 'Couldn’t copy. Select the text and copy it yourself.',
  };

  private readonly window = inject(DOCUMENT).defaultView;
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected async copy(): Promise<void> {
    try {
      // There is no clipboard on a page served without HTTPS, and then this throws as well.
      await this.window?.navigator.clipboard.writeText(this.text());
      this.show('copied');
    } catch {
      this.show('failed');
    }
  }

  private show(result: 'copied' | 'failed'): void {
    clearTimeout(this.timer);
    this.result.set(result);
    this.timer = setTimeout(() => this.result.set('none'), SHOWN_FOR);
  }
}
