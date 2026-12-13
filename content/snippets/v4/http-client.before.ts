import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';

import { Hero } from './hero';

@Injectable()
export class HeroService {
  constructor(private http: Http) {}

  getHeroes(): Observable<Hero[]> {
    // json() returns any, so the type is only a promise.
    return this.http
      .get('/api/heroes')
      .map((response) => response.json());
  }
}
