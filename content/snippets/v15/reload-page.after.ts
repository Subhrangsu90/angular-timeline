import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-refresh',
  template: '<button (click)="refresh()">Refresh</button>',
})
export class RefreshComponent {
  constructor(private router: Router) {}

  refresh() {
    this.router.navigateByUrl(this.router.url, {
      onSameUrlNavigation: 'reload',
    });
  }
}
