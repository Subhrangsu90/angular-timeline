import { EnvironmentInjector } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { loginGuard } from './login.guard';

it('stops a visitor without a login', () => {
  const injector = TestBed.inject(EnvironmentInjector);
  const allowed = injector.runInContext(() => loginGuard());
  expect(allowed).toBeFalse();
});
