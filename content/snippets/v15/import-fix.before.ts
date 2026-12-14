import { Component } from '@angular/core';

// Error: 'app-hero' is not a known element
@Component({
  selector: 'app-page',
  standalone: true,
  template: '<app-hero></app-hero>',
})
export class PageComponent {}
