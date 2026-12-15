import { Component } from '@angular/core';

@Component({
  selector: 'app-site-footer',
  template: `
    <footer class="page-wrap py-10 text-sm text-muted">
      <p class="max-w-prose">
        An independent guide, not run by the Angular team. Release dates come from the npm registry
        and the official
        <a
          class="text-ink underline"
          href="https://github.com/angular/angular/blob/main/CHANGELOG.md"
          >Angular changelog</a
        >.
      </p>
    </footer>
  `,
})
export class SiteFooter {}
