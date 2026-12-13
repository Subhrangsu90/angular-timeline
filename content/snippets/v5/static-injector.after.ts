import { Injector } from '@angular/core';

import { HeroService } from './hero.service';
import { Logger } from './logger';

// You list the dependencies, so nothing is looked up.
export const injector = Injector.create([
  { provide: Logger, deps: [] },
  { provide: HeroService, deps: [Logger] },
]);
