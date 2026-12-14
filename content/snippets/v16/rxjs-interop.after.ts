import { NgFor } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import {
  toObservable,
  toSignal,
} from '@angular/core/rxjs-interop';
import { debounceTime, switchMap } from 'rxjs';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [NgFor],
  template: `
    <input #box (input)="query.set(box.value)" />
    <p *ngFor="let name of names()">{{ name }}</p>
  `,
})
export class SearchComponent {
  private readonly http = inject(HttpClient);

  readonly query = signal('');
  // RxJS does the waiting. The state is in signals.
  readonly names = toSignal(
    toObservable(this.query).pipe(
      debounceTime(300),
      switchMap((query) =>
        this.http.get<string[]>(`/api/names?q=${query}`),
      ),
    ),
    { initialValue: [] },
  );
}
