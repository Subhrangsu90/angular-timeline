import { effect, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

it('saves the theme', () => {
  const theme = signal('light');
  let saved = '';

  TestBed.runInInjectionContext(() => {
    effect(() => (saved = theme()));
  });

  // Runs everything, as the real app does.
  TestBed.tick();
  expect(saved).toBe('light');
});
