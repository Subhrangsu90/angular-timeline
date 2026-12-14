import {
  Component,
  inject,
  Signal,
  signal,
} from '@angular/core';
import {
  ROUTER_OUTLET_DATA,
  RouterOutlet,
} from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <button (click)="compact.set(true)">Smaller</button>
    <router-outlet [routerOutletData]="compact()" />
  `,
})
export class AppComponent {
  readonly compact = signal(false);
}

@Component({
  selector: 'app-home',
  template: '<main [class.compact]="compact()">Home</main>',
})
export class HomeComponent {
  readonly compact = inject(
    ROUTER_OUTLET_DATA,
  ) as Signal<boolean>;
}
