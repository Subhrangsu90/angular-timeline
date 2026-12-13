import { Injectable } from '@angular/core';
import { Http } from '@angular/http';

@Injectable()
export class HeroService {
  constructor(private http: Http) {}

  getHeroes() {
    return this.http.get('api/heroes');
  }
}
