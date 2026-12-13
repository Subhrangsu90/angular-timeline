import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'hero-search',
  template: '',
})
export class HeroSearchComponent {
  constructor(route: ActivatedRoute) {
    const params = route.snapshot.queryParamMap;

    const tags = params.getAll('tag'); // always an array
    const page = params.get('page'); // a string or null
  }
}
