import { TestBed } from '@angular/core/testing';

import { CartService } from './cart.service';

it('starts empty', () => {
  const cart = TestBed.inject(CartService); // CartService

  expect(cart.count()).toBe(0);
});
