import { TestBed } from '@angular/core/testing';

import { CartService } from './cart.service';

it('starts empty', () => {
  const cart = TestBed.get(CartService); // any

  // A typing mistake, but no error until the test runs.
  expect(cart.cuont()).toBe(0);
});
