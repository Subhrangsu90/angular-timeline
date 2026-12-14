import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Maps {
  private readonly http = inject(HttpClient);

  // Needs provideHttpClient(withFetch()).
  load(id: string) {
    return this.http.get(`https://maps.test/${id}`, {
      // The other server does not see our address.
      referrerPolicy: 'no-referrer',
    });
  }
}
