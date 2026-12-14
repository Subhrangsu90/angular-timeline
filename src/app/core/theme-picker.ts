import { Component, inject } from '@angular/core';
import { Theme, ThemePreference } from './theme';

interface ThemeOption {
  readonly value: ThemePreference;
  readonly label: string;
}

@Component({
  selector: 'app-theme-picker',
  template: `
    <fieldset class="flex gap-0.5 sm:gap-1">
      <legend class="sr-only">Theme</legend>
      @for (option of options; track option.value) {
        <label
          class="cursor-pointer rounded-full px-2 sm:px-3 py-1.5 text-sm text-muted hover:text-ink has-checked:bg-panel has-checked:font-semibold has-checked:text-ink forced-colors:has-checked:underline has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus"
        >
          <input
            class="sr-only"
            type="radio"
            name="theme"
            [value]="option.value"
            [checked]="theme.preference() === option.value"
            (change)="theme.choose(option.value)"
          />
          {{ option.label }}
        </label>
      }
    </fieldset>
  `,
})
export class ThemePicker {
  protected readonly theme = inject(Theme);

  protected readonly options: readonly ThemeOption[] = [
    { value: 'system', label: 'Auto' },
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
  ];
}
