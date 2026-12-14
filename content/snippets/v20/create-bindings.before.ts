import {
  Component,
  inject,
  signal,
  ViewContainerRef,
} from '@angular/core';
import { Warning } from './warning';

@Component({
  selector: 'app-page',
  template: `<button (click)="show()">Show</button>`,
})
export class Page {
  private readonly container = inject(ViewContainerRef);
  readonly text = signal('Disk is full');

  show(): void {
    const ref = this.container.createComponent(Warning);

    // Runs once. A new text does not reach the warning.
    ref.setInput('text', this.text());
    ref.instance.closed.subscribe(() => ref.destroy());
  }
}
