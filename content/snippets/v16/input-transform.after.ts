import {
  booleanAttribute,
  Component,
  Input,
} from '@angular/core';

@Component({
  selector: 'app-panel',
  standalone: true,
  template: '<p [hidden]="!open">Details</p>',
})
export class PanelComponent {
  // <app-panel open> sets it to true.
  @Input({ transform: booleanAttribute }) open = false;
}
