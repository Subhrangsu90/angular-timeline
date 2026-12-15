import { Component, input } from '@angular/core';
import { CopyButton } from './copy-button';

/** A command to run, with a copy button. A long command wraps, so none of it is out of sight. */
@Component({
  selector: 'app-command',
  imports: [CopyButton],
  template: `
    <div class="flex min-h-13 items-center gap-2 rounded-md bg-panel py-1 pr-1 pl-4 text-ink">
      <code class="min-w-0 flex-1 font-mono text-sm/[22px] wrap-anywhere">{{ command() }}</code>
      <app-copy-button label="Copy the command" [text]="command()" />
    </div>
  `,
  host: { class: 'block' },
})
export class Command {
  readonly command = input.required<string>();
}
