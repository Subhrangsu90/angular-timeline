import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-voucher',
  template: `
    @if (/^[A-Z]{4}-[0-9]{4}$/.test(code())) {
      <p>This looks good.</p>
    }
  `,
})
export class Voucher {
  readonly code = signal('');
}
