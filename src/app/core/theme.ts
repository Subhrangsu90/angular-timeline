import {
  afterNextRender,
  computed,
  DestroyRef,
  DOCUMENT,
  inject,
  Service,
  signal,
} from '@angular/core';

export const THEME_PREFERENCES = ['system', 'light', 'dark'] as const;
export type ThemePreference = (typeof THEME_PREFERENCES)[number];
export type ColorScheme = Exclude<ThemePreference, 'system'>;

/** The inline script in index.html reads this key too, so the page never flashes the wrong theme. */
export const THEME_STORAGE_KEY = 'theme';

/** Holds the reader's theme choice, and keeps the page and local storage in step with it. */
@Service()
export class Theme {
  private readonly document = inject(DOCUMENT);
  private readonly current = signal<ThemePreference>('system');
  private readonly systemDark = signal(false);

  readonly preference = this.current.asReadonly();

  /** The theme on the screen now: the reader's choice, or the system's when there is none. */
  readonly scheme = computed<ColorScheme>(() => {
    const preference = this.current();
    if (preference !== 'system') {
      return preference;
    }
    return this.systemDark() ? 'dark' : 'light';
  });

  constructor() {
    const destroyRef = inject(DestroyRef);

    // Prerendered HTML always says "system", so the stored choice is read only after hydration.
    afterNextRender(() => {
      this.current.set(this.readStored());

      // Some environments, such as test DOMs, have no matchMedia.
      const media = this.document.defaultView?.matchMedia?.('(prefers-color-scheme: dark)');
      if (!media) {
        return;
      }
      const update = () => this.systemDark.set(media.matches);
      update();
      media.addEventListener('change', update);
      destroyRef.onDestroy(() => media.removeEventListener('change', update));
    });
  }

  /**
   * Switches to the other theme. When that is the system's theme, the page follows the system
   * again, so two clicks always return to where the reader started.
   */
  toggle(): void {
    const next: ColorScheme = this.scheme() === 'dark' ? 'light' : 'dark';
    const system: ColorScheme = this.systemDark() ? 'dark' : 'light';
    this.choose(next === system ? 'system' : next);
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
