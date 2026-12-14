import { Component, input, resource } from '@angular/core';

interface User {
  name: string;
}

@Component({
  selector: 'app-user',
  template: `
    @if (user.isLoading()) {
      Loading…
    } @else if (user.error()) {
      <button (click)="user.reload()">Try again</button>
    } @else {
      {{ user.value()?.name }}
    }
  `,
})
export class UserComponent {
  readonly id = input.required<number>();

  readonly user = resource({
    request: () => this.id(),
    loader: async ({ request: id, abortSignal }) => {
      const answer = await fetch(`/api/users/${id}`, {
        signal: abortSignal,
      });
      return (await answer.json()) as User;
    },
  });
}
