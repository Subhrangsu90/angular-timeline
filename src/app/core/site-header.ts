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
  imports: [RouterLink, RouterLinkActive, ThemePicker],
  template: `
    <header class="bg-ground">
      <div
        class="page-wrap flex min-h-17 items-center gap-8 max-sm:flex-wrap max-sm:gap-x-1 max-sm:gap-y-0 max-sm:pt-1.5"
      >
        <a
          routerLink="/"
          class="inline-flex min-h-11 items-center gap-2.5 text-[17px] leading-none font-extrabold whitespace-nowrap font-stretch-125%"
        >
          <!-- The Angular shape with one band for each era. Taller bands had more versions. The
               bands use the era text colours, so the logo follows the theme. The name next to it
               is the link text, so the logo adds nothing for a screen reader. -->
          <svg class="size-7 flex-none" viewBox="99.6 99.8 760 760" aria-hidden="true">
            <clipPath id="logo-shape">
              <polygon points="562.6,109.8 804.1,629.5 829.2,233.1" />
              <polygon points="624.9,655.9 334.3,655.9 297.2,745.8 479.6,849.8 662,745.8" />
              <polygon points="384.1,539.3 575.2,539.3 479.6,307" />
              <polygon points="396.6,109.8 130,233.1 155.1,629.5" />
            </clipPath>
            <g clip-path="url(#logo-shape)">
              @for (band of bands; track band.era) {
                <rect
                  class="fill-era"
                  [attr.data-era]="band.era"
                  x="99.6"
                  [attr.y]="band.y"
                  width="760"
                  [attr.height]="band.height"
                />
              }
            </g>
          </svg>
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
  /** The logo's bands, oldest era at the top. The heights are fitted to the shape. */
  protected readonly bands = [
    { era: 'angularjs', y: 99.8, height: 102.2 },
    { era: 'rewrite', y: 196, height: 182 },
    { era: 'ivy', y: 372, height: 146 },
    { era: 'standalone', y: 512, height: 136 },
    { era: 'signals', y: 642, height: 217.8 },
  ];

  protected readonly links = [
    // Every path starts with "/", so this one must match exactly, with or without a search.
    { path: '/', label: 'Timeline', active: samePath },
    { path: '/features', label: 'Features', active: { exact: false } },
    { path: '/compare', label: 'Compare', active: { exact: false } },
  ];
}
