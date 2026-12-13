import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  template: '<router-outlet></router-outlet>',
})
export class AppComponent {
  constructor(router: Router) {
    // Also jumps to the top when the user presses Back.
    router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd)
      )
      .subscribe(() => window.scrollTo(0, 0));
  }
}
