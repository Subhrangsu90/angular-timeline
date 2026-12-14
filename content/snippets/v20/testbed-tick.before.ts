// Angular 19
import { effect, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

it('saves the theme', () => {
  const theme = signal('light');
  let saved = '';

  TestBed.runInInjectionContext(() => {
    effect(() => (saved = theme()));
  });

  // Runs effects, but does not update a template.
  TestBed.flushEffects();
  expect(saved).toBe('light');
});
