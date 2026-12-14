import { AsyncPipe, NgFor } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import {
  BehaviorSubject,
  debounceTime,
  switchMap,
} from 'rxjs';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [AsyncPipe, NgFor],
  template: `
    <input #box (input)="query$.next(box.value)" />
    <p *ngFor="let name of names$ | async">{{ name }}</p>
  `,
})
export class SearchComponent {
  private readonly http = inject(HttpClient);

  readonly query$ = new BehaviorSubject('');
  readonly names$ = this.query$.pipe(
    debounceTime(300),
    switchMap((query) =>
      this.http.get<string[]>(`/api/names?q=${query}`),
    ),
  );
}
