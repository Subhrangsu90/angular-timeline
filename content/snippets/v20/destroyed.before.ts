import {
  Component,
  DestroyRef,
  inject,
  output,
} from '@angular/core';

@Component({
  selector: 'app-upload',
  template: `<button (click)="send()">Send</button>`,
})
export class Upload {
  readonly sent = output<void>();
  private gone = false;

  constructor() {
    inject(DestroyRef).onDestroy(() => (this.gone = true));
  }

  async send(): Promise<void> {
    await fetch('/api/files', { method: 'POST' });
    if (!this.gone) this.sent.emit();
  }
}
