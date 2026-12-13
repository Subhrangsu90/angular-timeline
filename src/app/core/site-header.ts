import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemePicker } from './theme-picker';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, ThemePicker],
  template: `
    <header
      class="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-2 gap-y-3 sm:gap-x-8 px-5 py-5 sm:px-8"
    >
      <a routerLink="/" class="font-extrabold sm:text-lg font-stretch-125%">Angular Timeline</a>

      <nav aria-label="Main" class="order-last w-full sm:order-none sm:w-auto">
        <ul class="flex gap-6">
          @for (link of links; track link.path) {
            <li>
              <a
                class="block border-b-2 border-transparent py-1.5 text-muted hover:text-ink aria-[current=page]:border-ink aria-[current=page]:text-ink"
                [routerLink]="link.path"
                routerLinkActive
                ariaCurrentWhenActive="page"
                [routerLinkActiveOptions]="{ exact: link.path === '/' }"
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
    { path: '/', label: 'Timeline' },
    { path: '/features', label: 'Features' },
    { path: '/compare', label: 'Compare' },
  ];
}
