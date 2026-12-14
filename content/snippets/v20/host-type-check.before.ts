import { Component, input } from '@angular/core';

@Component({
  selector: 'app-tab',
  template: `<ng-content />`,
  host: {
    // Wrong name, but the build says nothing.
    '[class.active]': 'isActive()',
  },
})
export class Tab {
  readonly active = input(false);
}
