import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-refresh',
  template: '<button (click)="refresh()">Refresh</button>',
})
export class RefreshComponent {
  constructor(private router: Router) {}

  async refresh() {
    // Changes the setting for the whole app and back
    this.router.onSameUrlNavigation = 'reload';
    await this.router.navigateByUrl(this.router.url);
    this.router.onSameUrlNavigation = 'ignore';
  }
}
