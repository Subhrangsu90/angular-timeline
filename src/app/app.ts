import { ViewportScroller } from '@angular/common';
import { Component, DOCUMENT, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { focusHeadingOnNavigation } from './core/focus-heading';
import { SiteFooter } from './core/site-footer';
import { SiteHeader } from './core/site-header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteFooter, SiteHeader],
  templateUrl: './app.html',
  host: { class: 'flex min-h-dvh flex-col' },
})
export class App {
  constructor() {
    focusHeadingOnNavigation();

    // Below 960px the version page's contents bar sticks to the top. A jump to an anchor leaves
    // room for it, like `scroll-padding-top` in styles.css does for the browser's own jumps.
    const window = inject(DOCUMENT).defaultView;
    inject(ViewportScroller).setOffset(() =>
      window?.matchMedia?.('(width < 60rem)').matches ? [0, 56] : [0, 0],
    );
  }

  /**
   * Handled here because `<base href="/">` would turn `#main` into a link to the home page. Focus
   * goes to the page heading, after the era rail, so the next Tab reaches the content itself.
   */
  protected skipToContent(event: Event, main: HTMLElement): void {
    event.preventDefault();
    (main.querySelector<HTMLElement>('h1[tabindex="-1"]') ?? main).focus();
  }
}
