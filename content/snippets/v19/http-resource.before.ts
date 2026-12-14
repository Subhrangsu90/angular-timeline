import { HttpClient } from '@angular/common/http';
import { Component, inject, input } from '@angular/core';
import {
  toObservable,
  toSignal,
} from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';

interface User {
  name: string;
}

@Component({
  selector: 'app-user',
  template: '{{ user()?.name }}',
})
export class UserComponent {
  private readonly http = inject(HttpClient);
  readonly id = input.required<number>();

  readonly user = toSignal(
    toObservable(this.id).pipe(
      switchMap((id) =>
        this.http.get<User>(`/api/users/${id}`),
      ),
    ),
  );
}
