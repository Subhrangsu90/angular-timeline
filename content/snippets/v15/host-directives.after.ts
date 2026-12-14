import { Component, Directive, Input } from '@angular/core';

@Directive({
  standalone: true,
  host: { '[attr.title]': 'tip' },
})
export class Tip {
  @Input() tip = '';
}

@Directive({
  standalone: true,
  host: { '[class.disabled]': 'disabled' },
})
export class CanDisable {
  @Input() disabled = false;
}

@Component({
  selector: 'app-menu-button',
  template: '<ng-content></ng-content>',
  hostDirectives: [
    { directive: Tip, inputs: ['tip'] },
    { directive: CanDisable, inputs: ['disabled'] },
  ],
})
export class MenuButtonComponent {}

// <app-menu-button tip="Open" [disabled]="true">
