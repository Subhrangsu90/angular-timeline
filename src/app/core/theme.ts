import { afterNextRender, DOCUMENT, inject, Service, signal } from '@angular/core';

export const THEME_PREFERENCES = ['system', 'light', 'dark'] as const;
export type ThemePreference = (typeof THEME_PREFERENCES)[number];

/** The inline script in index.html reads this key too, so the page never flashes the wrong theme. */
export const THEME_STORAGE_KEY = 'theme';

/** Holds the reader's theme choice, and keeps the page and local storage in step with it. */
@Service()
export class Theme {
  private readonly document = inject(DOCUMENT);
  private readonly current = signal<ThemePreference>('system');

  readonly preference = this.current.asReadonly();

  constructor() {
    // Prerendered HTML always says "system", so the stored choice is read only after hydration.
    afterNextRender(() => this.current.set(this.readStored()));
  }

  choose(preference: ThemePreference): void {
    this.current.set(preference);

    const root = this.document.documentElement;
    if (preference === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', preference);
    }

    try {
      this.document.defaultView?.localStorage.setItem(THEME_STORAGE_KEY, preference);
    } catch {
      // Storage can be blocked by the browser. The choice still applies until the page is closed.
    }
  }

  private readStored(): ThemePreference {
    try {
      const stored = this.document.defaultView?.localStorage.getItem(THEME_STORAGE_KEY);
      return THEME_PREFERENCES.find((preference) => preference === stored) ?? 'system';
    } catch {
      return 'system';
    }
  }
}
