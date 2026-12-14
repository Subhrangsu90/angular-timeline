import {
  Component,
  inject,
  Injectable,
  signal,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class LayoutService {
  readonly compact = signal(false);
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <button (click)="compact.set(true)">Smaller</button>
    <router-outlet />
  `,
})
export class AppComponent {
  readonly compact = inject(LayoutService).compact;
}

@Component({
  selector: 'app-home',
  template: '<main [class.compact]="compact()">Home</main>',
})
export class HomeComponent {
  readonly compact = inject(LayoutService).compact;
}
