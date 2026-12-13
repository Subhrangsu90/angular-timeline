import { httpResource } from '@angular/common/http';
import { Component, input } from '@angular/core';
import { User } from './user';

@Component({
  selector: 'app-user-card',
  template: `
    @if (user.hasValue()) {
      {{ user.value().name }}
    } @else if (user.error()) {
      Could not load this user.
    } @else {
      Loading…
    }
  `,
})
export class UserCard {
  readonly userId = input.required<string>();

  readonly user = httpResource<User>(
    () => `/api/users/${this.userId()}`,
  );
}
