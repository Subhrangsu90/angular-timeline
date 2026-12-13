import { ReflectiveInjector } from '@angular/core';

import { HeroService } from './hero.service';
import { Logger } from './logger';

// Reads the constructor types while the app is running.
export const injector =
  ReflectiveInjector.resolveAndCreate([
    Logger,
    HeroService,
  ]);
