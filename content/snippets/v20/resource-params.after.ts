import { Component, input, resource } from '@angular/core';

type User = { id: string; name: string };

@Component({
  selector: 'app-user-card',
  template: `
    @if (user.hasValue()) {
      <p>{{ user.value().name }}</p>
    } @else if (user.status() === 'error') {
      <p>This did not work.</p>
    }
  `,
})
export class UserCard {
  readonly id = input.required<string>();

  readonly user = resource({
    params: () => this.id(),
    loader: async ({ params, abortSignal }) => {
      const url = `/api/users/${params}`;
      const answer = await fetch(url, {
        signal: abortSignal,
      });
      return (await answer.json()) as User;
    },
  });
}
