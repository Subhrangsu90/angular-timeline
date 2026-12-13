import { Component } from '@angular/core';
import {
  animate,
  query,
  stagger,
  style,
  transition,
  trigger,
} from '@angular/animations';

@Component({
  selector: 'hero-list',
  animations: [
    trigger('list', [
      transition('* => *', [
        query(
          ':enter',
          [
            style({ opacity: 0 }),
            // Start each item 50 ms after the one before.
            stagger(50, [
              animate('200ms', style({ opacity: 1 })),
            ]),
          ],
          { optional: true }
        ),
      ]),
    ]),
  ],
  template: `
    <ul [@list]="heroes.length">
      <li *ngFor="let hero of heroes">{{ hero }}</li>
    </ul>
  `,
})
export class HeroListComponent {
  heroes = ['Ada', 'Grace', 'Linus'];
}
