import { httpResource } from '@angular/common/http';
import { Component, debounced, signal } from '@angular/core';

@Component({
  selector: 'app-search',
  template: `
    <input #box (input)="query.set(box.value)" />
    <p>{{ results.value()?.length ?? 0 }} results</p>
  `,
})
export class Search {
  readonly query = signal('');

  readonly settled = debounced(this.query, 300);

  readonly results = httpResource<string[]>(
    () => `/api/search?q=${this.settled.value()}`,
  );
}
