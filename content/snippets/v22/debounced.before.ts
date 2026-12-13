import { httpResource } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-search',
  template: `
    <input #box (input)="query.set(box.value)" />
    <p>{{ results.value()?.length ?? 0 }} results</p>
  `,
})
export class Search {
  readonly query = signal('');

  readonly settled = toSignal(
    toObservable(this.query).pipe(debounceTime(300)),
    { initialValue: '' },
  );

  readonly results = httpResource<string[]>(
    () => `/api/search?q=${this.settled()}`,
  );
}
