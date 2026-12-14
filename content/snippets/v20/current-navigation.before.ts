import { Component, inject, signal } from '@angular/core';
import {
  takeUntilDestroyed,
} from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';

@Component({
  selector: 'app-loading-bar',
  template: `
    @if (busy()) {
      <p role="status">Loading the next page…</p>
    }
  `,
})
export class LoadingBar {
  private readonly router = inject(Router);
  readonly busy = signal(false);

  constructor() {
    this.router.events
      .pipe(takeUntilDestroyed())
      .subscribe(() => {
        const now = this.router.getCurrentNavigation();
        this.busy.set(now !== null);
      });
  }
}
