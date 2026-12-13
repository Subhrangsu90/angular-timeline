import { HttpClient } from '@angular/common/http';
import { Component, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { User } from './user';

@Component({
  selector: 'app-user-card',
  template: `{{ user()?.name ?? 'Loading…' }}`,
})
export class UserCard {
  private readonly http = inject(HttpClient);
  readonly userId = input.required<string>();

  readonly user = toSignal(
    toObservable(this.userId).pipe(
      switchMap((id) =>
        this.http.get<User>(`/api/users/${id}`),
      ),
    ),
  );
}
