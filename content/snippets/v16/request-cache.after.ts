import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NamesService {
  private readonly http = inject(HttpClient);

  // With provideClientHydration(), the browser uses
  // the answer that the server already has.
  getNames(): Observable<string[]> {
    return this.http.get<string[]>('/api/names');
  }
}
