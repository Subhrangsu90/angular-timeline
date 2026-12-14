// Type "<app-hero" in the template and choose
// HeroComponent. The editor adds both import lines.
import { Component } from '@angular/core';

import { HeroComponent } from './hero.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent],
  template: '<app-hero />',
})
export class HomeComponent {}
