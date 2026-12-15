import { TestBed } from '@angular/core/testing';
import { Snippet } from '../content/snippet';
import { BeforeAfter } from './before-after';

const before: Snippet = { language: 'ts', lines: [[['plain', 'old']]] };
const after: Snippet = {
  language: 'ts',
  lines: [
    [
      ['keyword', 'if'],
      ['plain', ' (a) {'],
    ],
    [],
    [['plain', '  b();']],
    [['plain', '}']],
  ],
};

async function render(inputs: Record<string, unknown>) {
  const fixture = TestBed.createComponent(BeforeAfter);
  Object.entries(inputs).forEach(([name, value]) => fixture.componentRef.setInput(name, value));
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('BeforeAfter', () => {
  it('labels both blocks', async () => {
    const element = await render({ title: 'Signals', before, after });
    const blocks = [...element.querySelectorAll('pre')];

    expect(blocks.map((block) => block.getAttribute('aria-label'))).toEqual([
      'Before: Signals',
      'After: Signals',
    ]);
  });

  it('offers Aria tabs for a phone, with the new code first', async () => {
    const fixture = TestBed.createComponent(BeforeAfter);
    fixture.componentRef.setInput('title', 'Signals');
    fixture.componentRef.setInput('before', before);
    fixture.componentRef.setInput('after', after);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    const list = element.querySelector<HTMLElement>('[role="tablist"]')!;
    const tabs = [...element.querySelectorAll<HTMLElement>('[role="tab"]')];
    const state = () =>
      tabs.map((tab) => [tab.textContent?.trim(), tab.getAttribute('aria-selected')]);
    const hidden = () =>
      [...element.querySelectorAll('app-code-viewer')].map((block) =>
        block.classList.contains('max-sm:hidden'),
      );

    expect(list.getAttribute('aria-label')).toBe('Show the code');
    expect(state()).toEqual([
      ['Before', 'false'],
      ['After', 'true'],
    ]);
    // One stop for the Tab key, on the chosen tab.
    expect(tabs.map((tab) => tab.tabIndex)).toEqual([-1, 0]);
    expect(hidden()).toEqual([true, false]);

    tabs[0].click();
    await fixture.whenStable();
    expect(state()[0]).toEqual(['Before', 'true']);
    expect(hidden()).toEqual([false, true]);

    tabs[0].focus();
    tabs[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await fixture.whenStable();
    expect(state()[1]).toEqual(['After', 'true']);
    expect(document.activeElement).toBe(tabs[1]);
    expect(hidden()).toEqual([true, false]);
  });

  it('never hides a lone example', async () => {
    const element = await render({ title: 'Signals', after });

    expect(element.querySelector('[role="tablist"]')).toBeNull();
    expect(element.querySelector('app-code-viewer')?.classList.contains('max-sm:hidden')).toBe(
      false,
    );
  });

  it('shows one example when there is nothing to compare with', async () => {
    const element = await render({ title: 'Signals', after });

    expect(element.querySelectorAll('pre').length).toBe(1);
    expect(element.querySelector('figcaption')?.textContent?.trim()).toBe('Example');
  });

  it('keeps indentation and empty lines, and adds no other whitespace', async () => {
    const element = await render({ title: 'Signals', after });

    expect(element.querySelector('pre')?.textContent).toBe('if (a) {\n\n  b();\n}');
    expect(element.querySelector('.tok-keyword')?.textContent).toBe('if');
  });
});
