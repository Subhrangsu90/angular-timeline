import {
  Component,
  inject,
  inputBinding,
  signal,
  twoWayBinding,
  ViewContainerRef,
} from '@angular/core';
import { CdkTrapFocus } from '@angular/cdk/a11y';
import { Panel } from './panel';

@Component({
  selector: 'app-page',
  template: `<button (click)="show()">Filters</button>`,
})
export class Page {
  private readonly container = inject(ViewContainerRef);
  readonly open = signal(true);

  show(): void {
    this.container.createComponent(Panel, {
      // The same as [(open)]="open".
      bindings: [twoWayBinding('open', this.open)],
      directives: [
        {
          type: CdkTrapFocus,
          bindings: [
            inputBinding('cdkTrapFocus', () => true),
          ],
        },
      ],
    });
  }
}
