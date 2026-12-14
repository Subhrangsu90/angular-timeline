import { TestBed } from '@angular/core/testing';

import { loginGuard } from './login.guard';

it('stops a visitor without a login', () => {
  const allowed = TestBed.runInInjectionContext(() =>
    loginGuard()
  );
  expect(allowed).toBeFalse();
});
