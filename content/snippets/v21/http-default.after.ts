import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

// This works in a new app, without any provider.
@Injectable({ providedIn: 'root' })
export class Weather {
  private readonly http = inject(HttpClient);

  today() {
    return this.http.get<{ degrees: number }>('/api/today');
  }
}
