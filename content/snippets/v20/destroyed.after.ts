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
  private readonly destroyRef = inject(DestroyRef);

  async send(): Promise<void> {
    await fetch('/api/files', { method: 'POST' });
    if (!this.destroyRef.destroyed) this.sent.emit();
  }
}
