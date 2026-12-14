import { Component, inject } from '@angular/core';
import { isActive, Router } from '@angular/router';

@Component({
  selector: 'app-settings-tab',
  template: `
    <div [class.active]="active()">Settings</div>
  `,
})
export class SettingsTab {
  readonly active = isActive('/settings', inject(Router), {
    queryParams: 'ignored',
  });
}
