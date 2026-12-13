import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'hero-search',
  template: '',
})
export class HeroSearchComponent {
  constructor(route: ActivatedRoute) {
    const params = route.snapshot.queryParams;

    // /search?tag=a gives 'a', ?tag=a&tag=b gives an array.
    const tags = Array.isArray(params['tag'])
      ? params['tag']
      : [params['tag']];
  }
}
