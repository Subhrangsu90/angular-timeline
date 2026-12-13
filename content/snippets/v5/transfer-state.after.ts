import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  TransferState,
  makeStateKey,
} from '@angular/platform-browser';

import { Hero } from './hero';

const HEROES = makeStateKey<Hero[]>('heroes');

@Component({
  selector: 'hero-list',
  template: `
    <p *ngFor="let hero of heroes">{{ hero.name }}</p>
  `,
})
export class HeroListComponent implements OnInit {
  heroes: Hero[];

  constructor(
    private http: HttpClient,
    private state: TransferState
  ) {}

  ngOnInit() {
    // In the browser, use what the server already loaded.
    this.heroes = this.state.get(HEROES, null);

    if (!this.heroes) {
      this.http
        .get<Hero[]>('/api/heroes')
        .subscribe((heroes) => {
          this.heroes = heroes;
          this.state.set(HEROES, heroes);
        });
    }
  }
}
