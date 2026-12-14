import {
  assertInInjectionContext,
  Component,
  inject,
  Injector,
  runInInjectionContext,
} from '@angular/core';

import { AuthService } from './auth.service';

function isAdmin(): boolean {
  // A clear error if someone calls this too late
  assertInInjectionContext(isAdmin);
  return inject(AuthService).isAdmin;
}

@Component({
  selector: 'app-menu',
  standalone: true,
  template: '<button (click)="open()">Open</button>',
})
export class MenuComponent {
  private readonly injector = inject(Injector);

  open(): void {
    if (runInInjectionContext(this.injector, isAdmin)) {
      console.log('Admin menu');
    }
  }
}
