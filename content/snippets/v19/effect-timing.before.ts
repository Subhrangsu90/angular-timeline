import {
  Component,
  effect,
  input,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-page',
  template: 'You opened {{ count() }} pages',
})
export class PageComponent {
  readonly page = input.required<string>();
  readonly count = signal(0);

  constructor() {
    effect(
      () => {
        this.page();
        this.count.update((n) => n + 1);
      },
      // Without this, Angular throws an error.
      { allowSignalWrites: true },
    );
  }
}
