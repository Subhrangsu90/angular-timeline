import { Component, computed, inject } from '@angular/core';
import { Theme } from './theme';

/**
 * One button that switches between the light and dark theme. It starts from the system setting,
 * so "Auto" needs no button of its own. The label says what a click does.
 */
@Component({
  selector: 'app-theme-picker',
  template: `
    <button
      type="button"
      class="inline-flex size-11 items-center justify-center rounded-md border border-transparent text-ink hover:bg-panel motion-safe:transition-colors motion-safe:duration-120 motion-safe:ease-out"
      [attr.aria-label]="label()"
      (click)="theme.toggle()"
    >
      <svg
        class="size-5 fill-none stroke-current"
        viewBox="0 0 20 20"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="6.5" />
        <path class="fill-current" d="M10 3.5a6.5 6.5 0 0 1 0 13z" />
      </svg>
    </button>
  `,
})
export class ThemePicker {
  protected readonly theme = inject(Theme);

  protected readonly label = computed(() =>
    this.theme.scheme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
  );
}
