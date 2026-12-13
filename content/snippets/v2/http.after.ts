import { Component } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';

@Component({
  selector: 'hero-list',
  template: `
    <ul>
      <li *ngFor="let hero of heroes | async">
        {{ hero.name }}
      </li>
    </ul>
  `,
})
export class HeroListComponent {
  heroes: Observable<{ name: string }[]>;

  constructor(http: Http) {
    this.heroes = http
      .get('api/heroes')
      .map((response) => response.json());
  }
}
