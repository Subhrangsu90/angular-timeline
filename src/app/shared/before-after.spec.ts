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

  it('offers tabs for a phone, with the new code first', async () => {
    const fixture = TestBed.createComponent(BeforeAfter);
    fixture.componentRef.setInput('title', 'Signals');
    fixture.componentRef.setInput('before', before);
    fixture.componentRef.setInput('after', after);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    const tabs = [...element.querySelectorAll<HTMLInputElement>('fieldset input[type="radio"]')];
    const hidden = () =>
      [...element.querySelectorAll('app-code-viewer')].map((block) =>
        block.classList.contains('max-sm:hidden'),
      );

    expect(element.querySelector('legend')?.textContent).toBe('Show the code');
    expect(tabs.map(({ value, checked }) => [value, checked])).toEqual([
      ['Before', false],
      ['After', true],
    ]);
    expect(tabs[0].name).toBe(tabs[1].name);
    expect(hidden()).toEqual([true, false]);

    tabs[0].click();
    await fixture.whenStable();

    expect(hidden()).toEqual([false, true]);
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
