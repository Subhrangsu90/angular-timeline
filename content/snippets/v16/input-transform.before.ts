import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-panel',
  standalone: true,
  template: '<p [hidden]="!open">Details</p>',
})
export class PanelComponent {
  // In <app-panel open>, the value is an empty text.
  @Input()
  get open(): boolean {
    return this.isOpen;
  }
  set open(value: boolean | string) {
    this.isOpen = value !== false && value !== 'false';
  }
  private isOpen = false;
}
