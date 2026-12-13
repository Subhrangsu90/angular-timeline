import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Hero } from './hero';

@Component({
  selector: 'hero-list',
  template: `
    <p *ngFor="let hero of heroes">{{ hero.name }}</p>
  `,
})
export class HeroListComponent implements OnInit {
  heroes: Hero[];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    // Runs on the server, then again in the browser.
    this.http
      .get<Hero[]>('/api/heroes')
      .subscribe((heroes) => (this.heroes = heroes));
  }
}
