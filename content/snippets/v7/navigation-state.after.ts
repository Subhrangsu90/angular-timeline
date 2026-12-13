import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'hero-list',
  template: `
    <a routerLink="/hero/1" [state]="{ from: 'list' }">
      Ada
    </a>
  `,
})
export class HeroListComponent {}

@Component({
  selector: 'hero-detail',
  template: 'Opened from: {{ from }}',
})
export class HeroDetailComponent {
  from: string;

  constructor(router: Router) {
    // The value travels with the link, not in the URL.
    const navigation = router.getCurrentNavigation();
    const state = navigation && navigation.extras.state;
    this.from = state ? state.from : 'somewhere else';
  }
}
