import {
  TestBed,
  waitForAsync,
} from '@angular/core/testing';

import { HeroComponent } from './hero.component';

beforeEach(waitForAsync(() => {
  TestBed.configureTestingModule({
    declarations: [HeroComponent],
  }).compileComponents();
}));
