import { inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Warning } from './warning';

it('shows a new text', async () => {
  const text = signal('Disk is full');
  const fixture = TestBed.createComponent(Warning, {
    bindings: [inputBinding('text', text)],
  });

  text.set('All good');
  await fixture.whenStable();
  expect(fixture.nativeElement.textContent).toContain(
    'All good',
  );
});
