import { Component } from '@angular/core';

@Component({
  selector: 'hero-list',
  template: `
    <ul>
      <li *ngFor="let hero of heroes">
        <button (click)="select(hero)">{{ hero }}</button>
      </li>
    </ul>
    <p>Selected: {{ selected }}</p>
  `,
})
export class HeroListComponent {
  heroes = ['Ada', 'Grace'];
  selected: string;

  select(hero: string) {
    this.selected = hero;
  }
}
