import { Component, NgModule } from '@angular/core';

@Component({
  selector: 'app-badge',
  template: '<strong>New</strong>',
})
export class BadgeComponent {}

@Component({
  selector: 'app-card',
  imports: [BadgeComponent],
  template: '<app-badge />',
})
export class CardComponent {}

// Only a component in a module needs a note now.
@Component({
  selector: 'app-old-card',
  standalone: false,
  template: 'Old card',
})
export class OldCardComponent {}

@NgModule({ declarations: [OldCardComponent] })
export class OldModule {}
