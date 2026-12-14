import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-loading-bar',
  template: `
    @if (busy()) {
      <p role="status">Loading the next page…</p>
      <button (click)="stop()">Stay here</button>
    }
  `,
})
export class LoadingBar {
  private readonly router = inject(Router);
  readonly busy = computed(
    () => this.router.currentNavigation() !== null,
  );

  stop(): void {
    // abort() came in 20.0.
    this.router.currentNavigation()?.abort();
  }
}
