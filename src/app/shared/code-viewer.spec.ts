import { DeferBlockBehavior, DeferBlockState, TestBed } from '@angular/core/testing';
import { Snippet } from '../content/snippet';
import { CodeViewer } from './code-viewer';

const snippet: Snippet = {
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
const code = 'if (a) {\n\n  b();\n}';

describe('CodeViewer', () => {
  async function render() {
    TestBed.configureTestingModule({ deferBlockBehavior: DeferBlockBehavior.Manual });
    const fixture = TestBed.createComponent(CodeViewer);
    fixture.componentRef.setInput('snippet', snippet);
    fixture.componentRef.setInput('caption', 'Example');
    fixture.componentRef.setInput('label', 'Example: if');
    await fixture.whenStable();
    const [colours] = await fixture.getDeferBlocks();
    const element: HTMLElement = fixture.nativeElement;
    return { block: element.querySelector('pre')!, colours };
  }

  it('shows the same text before and after the colours arrive', async () => {
    const { block, colours } = await render();
    expect(block.textContent).toBe(code);
    expect(block.querySelector('span')).toBeNull();

    await colours.render(DeferBlockState.Complete);

    expect(block.textContent).toBe(code);
    expect(block.querySelector('.tok-keyword')?.textContent).toBe('if');
  });

  it('copies only the code, without the caption', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    const { block } = await render();
    const button = block.closest('figure')!.querySelector('figcaption button')!;

    expect(button.getAttribute('aria-label')).toBe('Copy the code');
    button.dispatchEvent(new MouseEvent('click'));

    expect(writeText).toHaveBeenCalledWith(code);
    Reflect.deleteProperty(navigator, 'clipboard');
  });

  it('can be reached with the keyboard, and has a name', async () => {
    const { block } = await render();

    expect(block.tabIndex).toBe(0);
    expect(block.getAttribute('role')).toBe('group');
    expect(block.getAttribute('aria-label')).toBe('Example: if');
  });
});
