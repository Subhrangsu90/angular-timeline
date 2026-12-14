import { httpResource } from '@angular/common/http';
import { Component, input } from '@angular/core';

interface User {
  name: string;
}

@Component({
  selector: 'app-user',
  template: `
    @if (user.isLoading()) {
      Loading…
    } @else if (user.error()) {
      Error {{ user.statusCode() }}
    } @else {
      {{ user.value()?.name }}
    }
  `,
})
export class UserComponent {
  readonly id = input.required<number>();

  readonly user = httpResource<User>(
    () => `/api/users/${this.id()}`,
  );
}
