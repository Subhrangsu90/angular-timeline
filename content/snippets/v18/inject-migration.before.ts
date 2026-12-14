import { Component, Inject, Optional } from '@angular/core';

import { AuthService } from './auth.service';
import { THEME } from './theme';

@Component({
  selector: 'app-menu',
  standalone: true,
  template: '',
})
export class MenuComponent {
  constructor(
    private auth: AuthService,
    @Inject(THEME) @Optional() readonly theme: string,
  ) {}
}
