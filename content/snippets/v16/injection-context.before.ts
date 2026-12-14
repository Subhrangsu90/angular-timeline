import {
  Component,
  EnvironmentInjector,
  inject,
} from '@angular/core';

import { AuthService } from './auth.service';

const isAdmin = () => inject(AuthService).isAdmin;

@Component({
  selector: 'app-menu',
  standalone: true,
  template: '<button (click)="open()">Open</button>',
})
export class MenuComponent {
  private readonly injector = inject(EnvironmentInjector);

  open(): void {
    // Finds the services of the app, but not
    // the ones that a component provides.
    if (this.injector.runInContext(isAdmin)) {
      console.log('Admin menu');
    }
  }
}
