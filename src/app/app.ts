import { Component } from '@angular/core';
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
  }

  /** Handled here because `<base href="/">` would turn `#main` into a link to the home page. */
  protected skipToContent(event: Event, main: HTMLElement): void {
    event.preventDefault();
    main.focus();
  }
}
