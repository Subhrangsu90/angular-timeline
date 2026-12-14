import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Prices {
  private readonly http = inject(HttpClient);

  load() {
    return this.http.get<number[]>('/api/prices', {
      timeout: 5000,
      // These are for fetch, so add withFetch() to
      // provideHttpClient().
      priority: 'high',
      cache: 'no-store',
    });
  }
}
