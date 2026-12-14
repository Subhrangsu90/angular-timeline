// ng generate @angular/core:inject
import { Component, inject } from '@angular/core';

import { AuthService } from './auth.service';
import { THEME } from './theme';

@Component({
  selector: 'app-menu',
  standalone: true,
  template: '',
})
export class MenuComponent {
  private auth = inject(AuthService);
  readonly theme = inject(THEME, { optional: true });
}
