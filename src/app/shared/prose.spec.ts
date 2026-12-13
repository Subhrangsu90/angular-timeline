import { TestBed } from '@angular/core/testing';
import { Prose } from './prose';

describe('Prose', () => {
  it('shows text between backticks as code and keeps the spaces around it', async () => {
    const fixture = TestBed.createComponent(Prose);
    fixture.componentRef.setInput('text', 'Use `set()` or `update()`, not `mutate()`.');
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).toBe('Use set() or update(), not mutate().');
    expect([...element.querySelectorAll('code')].map((code) => code.textContent)).toEqual([
      'set()',
      'update()',
      'mutate()',
    ]);
  });
});
