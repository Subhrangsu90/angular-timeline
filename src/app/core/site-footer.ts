import { Component } from '@angular/core';

/** Where the facts come from, and the credit that the logo's licence asks for. */
@Component({
  selector: 'app-site-footer',
  template: `
    <footer class="page-wrap">
      <div class="border-t border-line pt-8 pb-12 text-sm/[22px] text-muted">
        <p class="max-w-prose">
          An independent guide, not run by the Angular team. Release dates come from the npm
          registry and the official
          <a
            class="text-ink underline"
            href="https://github.com/angular/angular/blob/main/CHANGELOG.md"
            >Angular changelog</a
          >.
        </p>
        <p class="mt-2 max-w-prose">
          Logo adapted from the
          <a class="text-ink underline" href="https://angular.dev/press-kit">Angular logo</a>,
          <a class="text-ink underline" href="https://creativecommons.org/licenses/by/4.0/"
            >CC BY 4.0</a
          >. Not affiliated with the Angular team.
        </p>
      </div>
    </footer>
  `,
})
export class SiteFooter {}
