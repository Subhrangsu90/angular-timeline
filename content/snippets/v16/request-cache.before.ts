import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {
  makeStateKey,
  TransferState,
} from '@angular/platform-browser';
import { Observable, of, tap } from 'rxjs';

const NAMES = makeStateKey<string[]>('names');

@Injectable({ providedIn: 'root' })
export class NamesService {
  private readonly http = inject(HttpClient);
  private readonly state = inject(TransferState);

  getNames(): Observable<string[]> {
    // In the browser: did the server send the answer?
    const saved = this.state.get(NAMES, null);
    if (saved) {
      return of(saved);
    }
    return this.http
      .get<string[]>('/api/names')
      .pipe(tap((names) => this.state.set(NAMES, names)));
  }
}
