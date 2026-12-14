import {
  Component,
  effect,
  input,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-user',
  template: `
    @if (loading()) {
      Loading…
    } @else {
      {{ name() }}
    }
  `,
})
export class UserComponent {
  readonly id = input.required<number>();
  readonly name = signal('');
  readonly loading = signal(false);

  constructor() {
    effect((onCleanup) => {
      const id = this.id();
      const stop = new AbortController();
      onCleanup(() => stop.abort());

      this.loading.set(true);
      fetch(`/api/users/${id}`, { signal: stop.signal })
        .then((answer) => answer.json())
        .then((user) => {
          this.name.set(user.name);
          this.loading.set(false);
        });
    }, { allowSignalWrites: true });
  }
}
