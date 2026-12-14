import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  theme = 'light';

  use(theme: string): void {
    this.theme = theme;
    this.save();
  }

  reset(): void {
    this.theme = 'light';
    // Each method must remember this line.
    this.save();
  }

  private save(): void {
    localStorage.setItem('theme', this.theme);
  }
}
