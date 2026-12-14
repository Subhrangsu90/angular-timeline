import { Component } from '@angular/core';

// Both lines are added by the quick fix
import { HeroComponent } from './hero.component';

@Component({
  selector: 'app-page',
  standalone: true,
  template: '<app-hero></app-hero>',
  imports: [HeroComponent],
})
export class PageComponent {}
