import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-voucher',
  template: `
    @if (valid()) {
      <p>This looks good.</p>
    }
  `,
})
export class Voucher {
  readonly code = signal('');

  valid() {
    return /^[A-Z]{4}-[0-9]{4}$/.test(this.code());
  }
}
