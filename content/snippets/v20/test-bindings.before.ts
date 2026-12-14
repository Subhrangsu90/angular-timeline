import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Warning } from './warning';

// A second component, only for the test.
@Component({
  imports: [Warning],
  template: `
    <app-warning [text]="text()" (closed)="closed = true" />
  `,
})
class TestHost {
  readonly text = signal('Disk is full');
  closed = false;
}

it('shows a new text', async () => {
  const fixture = TestBed.createComponent(TestHost);
  fixture.componentInstance.text.set('All good');
  await fixture.whenStable();
  expect(fixture.nativeElement.textContent).toContain(
    'All good',
  );
});
