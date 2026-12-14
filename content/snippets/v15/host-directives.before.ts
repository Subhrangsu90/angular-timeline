import { Component, Directive, Input } from '@angular/core';

@Directive({ host: { '[attr.title]': 'tip' } })
export abstract class HasTip {
  @Input() tip = '';
}

// A class can extend only one other class.
// There is no room for a second behaviour.
@Component({
  selector: 'app-menu-button',
  template: '<ng-content></ng-content>',
})
export class MenuButtonComponent extends HasTip {}
