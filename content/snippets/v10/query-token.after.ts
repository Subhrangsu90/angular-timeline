import {
  Component,
  forwardRef,
  InjectionToken,
  ViewChild,
} from '@angular/core';

export interface Panel {
  open(): void;
}
export const PANEL = new InjectionToken<Panel>('PANEL');

@Component({
  selector: 'app-help',
  template: 'Help',
  providers: [
    {
      provide: PANEL,
      useExisting: forwardRef(() => HelpComponent),
    },
  ],
})
export class HelpComponent implements Panel {
  open() {}
}

@Component({
  selector: 'app-page',
  template: '<app-help></app-help>',
})
export class PageComponent {
  // Finds any component that offers a PANEL.
  @ViewChild(PANEL) panel: Panel;
}
