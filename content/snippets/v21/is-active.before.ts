import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-settings-tab',
  template: `
    <div [class.active]="active">Settings</div>
  `,
})
export class SettingsTab {
  private readonly router = inject(Router);

  // Angular runs this at every check of the template.
  get active() {
    return this.router.isActive('/settings', {
      paths: 'subset',
      queryParams: 'ignored',
      fragment: 'ignored',
      matrixParams: 'ignored',
    });
  }
}
