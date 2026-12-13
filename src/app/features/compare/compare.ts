import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-compare',
  imports: [RouterLink],
  template: `
    <h1 tabindex="-1" class="text-4xl font-extrabold font-stretch-125%">Compare versions</h1>
    <p class="mt-5 max-w-prose text-lg text-muted">
      Pick two versions and see everything that changed between them.
    </p>
    <p class="mt-10 max-w-prose rounded-2xl bg-panel p-5">
      Comparing isn’t available yet. You can read the versions one at a time on the
      <a class="underline" routerLink="/">timeline</a>.
    </p>
  `,
})
export class Compare {}
