import { Component, model } from '@angular/core';

@Component({
  selector: 'app-switch',
  standalone: true,
  template: `
    <button (click)="toggle()">
      {{ on() ? 'On' : 'Off' }}
    </button>
  `,
})
export class SwitchComponent {
  on = model(false);

  toggle() {
    this.on.update((on) => !on);
  }
}
