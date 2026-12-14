import { Component } from '@angular/core';

import { AuthService } from './auth.service';

// One page that has to contain both home pages
@Component({
  selector: 'app-home-switch',
  template: `
    <app-admin-home *ngIf="auth.isAdmin"></app-admin-home>
    <app-home *ngIf="!auth.isAdmin"></app-home>
  `,
})
export class HomeSwitchComponent {
  constructor(public auth: AuthService) {}
}
