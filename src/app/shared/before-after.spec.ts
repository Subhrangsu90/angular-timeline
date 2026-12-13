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

  it('shows one example when there is nothing to compare with', async () => {
    const element = await render({ title: 'Signals', after });

    expect(element.querySelectorAll('pre').length).toBe(1);
    expect(element.querySelector('figcaption')?.textContent).toBe('Example');
  });

  it('keeps indentation and empty lines, and adds no other whitespace', async () => {
    const element = await render({ title: 'Signals', after });

    expect(element.querySelector('pre')?.textContent).toBe('if (a) {\n\n  b();\n}');
    expect(element.querySelector('.tok-keyword')?.textContent).toBe('if');
  });
});
