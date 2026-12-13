import { afterNextRender, DOCUMENT, inject, Injector } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { distinctUntilChanged, filter, map, skip } from 'rxjs';

/**
 * Moves focus to the page heading after each in-app navigation, so screen readers announce the new
 * page and keyboard users start at its top. Skips the first load, and changes that only affect the
 * query string or fragment. Call it in an injection context.
 */
export function focusHeadingOnNavigation(): void {
  const document = inject(DOCUMENT);
  const injector = inject(Injector);

  inject(Router)
    .events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects.split(/[?#]/)[0]),
      distinctUntilChanged(),
      skip(1),
      takeUntilDestroyed(),
    )
    .subscribe(() => {
      afterNextRender(
        // The router already restores the scroll position, so focus must not move it.
        () => document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true }),
        { injector },
      );
    });
}
