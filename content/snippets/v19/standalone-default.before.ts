import { Component } from '@angular/core';

@Component({
  selector: 'app-badge',
  standalone: true,
  template: '<strong>New</strong>',
})
export class BadgeComponent {}

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [BadgeComponent],
  template: '<app-badge />',
})
export class CardComponent {}
