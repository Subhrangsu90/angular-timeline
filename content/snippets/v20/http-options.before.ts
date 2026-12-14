import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { timeout } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class Prices {
  private readonly http = inject(HttpClient);

  load() {
    // A very long time without an answer is an error.
    return this.http
      .get<number[]>('/api/prices')
      .pipe(timeout(5000));
  }
}
