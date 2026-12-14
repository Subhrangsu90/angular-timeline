import { effect, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal('light');

  constructor() {
    // Runs once, and again each time the theme changes
    effect(() => {
      localStorage.setItem('theme', this.theme());
    });
  }

  reset(): void {
    this.theme.set('light');
  }
}
