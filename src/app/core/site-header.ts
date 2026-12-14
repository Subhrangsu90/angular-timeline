import { Component } from '@angular/core';
import { IsActiveMatchOptions, RouterLink, RouterLinkActive } from '@angular/router';
import { ThemePicker } from './theme-picker';

const samePath: IsActiveMatchOptions = {
  paths: 'exact',
  queryParams: 'ignored',
  matrixParams: 'ignored',
  fragment: 'ignored',
};

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, ThemePicker],
  template: `
    <header
      class="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-2 gap-y-3 sm:gap-x-8 px-5 py-5 sm:px-8"
    >
      <a routerLink="/" class="font-extrabold sm:text-lg font-stretch-125%">Angular Timeline</a>

      <nav aria-label="Main" class="order-last w-full sm:order-none sm:w-auto">
        <ul class="flex flex-wrap gap-x-6">
          @for (link of links; track link.path) {
            <li>
              <a
                class="block py-1.5 text-muted decoration-2 underline-offset-8 hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline"
                [routerLink]="link.path"
                routerLinkActive
                ariaCurrentWhenActive="page"
                [routerLinkActiveOptions]="link.active"
                >{{ link.label }}</a
              >
            </li>
          }
        </ul>
      </nav>

      <app-theme-picker class="ml-auto" />
    </header>
  `,
})
export class SiteHeader {
  protected readonly links = [
    // Every path starts with "/", so this one must match exactly, with or without a search.
    { path: '/', label: 'Timeline', active: samePath },
    { path: '/features', label: 'Features', active: { exact: false } },
    { path: '/compare', label: 'Compare', active: { exact: false } },
  ];
}
