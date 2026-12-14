import { async, TestBed } from '@angular/core/testing';

import { HeroComponent } from './hero.component';

// Not the same as JavaScript's own async.
beforeEach(async(() => {
  TestBed.configureTestingModule({
    declarations: [HeroComponent],
  }).compileComponents();
}));
