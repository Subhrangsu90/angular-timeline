import {
  Component,
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/core';

@Component({
  selector: 'hero-card',
  animations: [
    trigger('heroState', [
      state('inactive', style({ transform: 'scale(1)' })),
      state('active', style({ transform: 'scale(1.1)' })),
      transition('inactive <=> active', animate('100ms')),
    ]),
  ],
  template: `
    <button [@heroState]="heroState" (click)="toggle()">
      Windstorm
    </button>
  `,
})
export class HeroCardComponent {
  heroState = 'inactive';

  toggle() {
    this.heroState =
      this.heroState === 'active' ? 'inactive' : 'active';
  }
}
