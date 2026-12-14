// Angular 19
import { Component, input, resource } from '@angular/core';

type User = { id: string; name: string };

@Component({
  selector: 'app-user-card',
  template: `<p>{{ user.value()?.name ?? 'No user' }}</p>`,
})
export class UserCard {
  readonly id = input.required<string>();

  readonly user = resource({
    request: () => this.id(),
    loader: async ({ request, abortSignal }) => {
      const url = `/api/users/${request}`;
      const answer = await fetch(url, {
        signal: abortSignal,
      });
      return (await answer.json()) as User;
    },
  });
}
