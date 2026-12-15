import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { IsActiveMatchOptions, RouterLink, RouterLinkActive } from '@angular/router';
import { ThemePicker } from './theme-picker';

const samePath: IsActiveMatchOptions = {
  paths: 'exact',
  queryParams: 'ignored',
  matrixParams: 'ignored',
  fragment: 'ignored',
};

/** Brand, three links and the theme switch. On a phone the links move to a second line. */
@Component({
  selector: 'app-site-header',
  imports: [NgOptimizedImage, RouterLink, RouterLinkActive, ThemePicker],
  template: `
    <header class="bg-ground">
      <div
        class="page-wrap flex min-h-17 items-center gap-8 max-sm:flex-wrap max-sm:gap-x-1 max-sm:gap-y-0 max-sm:pt-1.5"
      >
        <a
          routerLink="/"
          class="inline-flex min-h-11 items-center gap-2.5 text-[17px] leading-none font-extrabold whitespace-nowrap font-stretch-125%"
        >
          <!-- The era strip. The name next to it is the link text, so the image adds nothing. -->
          <img ngSrc="/icon.svg" width="26" height="26" alt="" priority />
          Angular Timeline
        </a>

        <nav aria-label="Main" class="max-sm:order-last max-sm:-mx-3.5 max-sm:mb-1 max-sm:w-full">
          <ul class="flex gap-1">
            @for (link of links; track link.path) {
              <li>
                <a
                  class="inline-flex min-h-11 items-center rounded-md px-3.5 text-[15px]/5 font-semibold text-muted decoration-2 underline-offset-8 hover:bg-panel hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline motion-safe:transition-colors motion-safe:duration-120 motion-safe:ease-out"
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
      </div>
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
