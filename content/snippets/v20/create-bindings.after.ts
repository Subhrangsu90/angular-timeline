import {
  Component,
  ComponentRef,
  inject,
  inputBinding,
  outputBinding,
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
    const close = () => ref.destroy();
    const ref: ComponentRef<Warning> =
      this.container.createComponent(Warning, {
        bindings: [
          // Follows the signal, like [text]="text()".
          inputBinding('text', this.text),
          outputBinding('closed', close),
        ],
      });
  }
}
