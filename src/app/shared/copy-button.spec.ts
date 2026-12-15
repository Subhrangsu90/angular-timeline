import { TestBed } from '@angular/core/testing';
import { Command } from './command';

describe('Command and its copy button', () => {
  const writeText = vi.fn<(text: string) => Promise<void>>();

  beforeEach(() => {
    writeText.mockReset().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
  });

  afterEach(() => {
    vi.useRealTimers();
    Reflect.deleteProperty(navigator, 'clipboard');
  });

  async function render() {
    const fixture = TestBed.createComponent(Command);
    fixture.componentRef.setInput('command', 'ng update @angular/core@21 @angular/cli@21');
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    return {
      fixture,
      button: element.querySelector('button')!,
      status: () => element.querySelector('[role="status"]')?.textContent?.trim(),
      icon: () => element.querySelector('button svg')!.innerHTML,
    };
  }

  it('shows the command, and names the button', async () => {
    const { fixture, button, status } = await render();

    expect(fixture.nativeElement.querySelector('code')?.textContent).toBe(
      'ng update @angular/core@21 @angular/cli@21',
    );
    expect(button.getAttribute('aria-label')).toBe('Copy the command');
    expect(button.type).toBe('button');
    expect(status()).toBe('');
  });

  it('copies the command, says so, and goes back after 1.6 seconds', async () => {
    const { fixture, button, status, icon } = await render();
    const copyIcon = icon();
    // Only from here, because Angular waits for timers too.
    vi.useFakeTimers();

    button.click();
    await vi.advanceTimersByTimeAsync(0);
    fixture.detectChanges();

    expect(writeText).toHaveBeenCalledWith('ng update @angular/core@21 @angular/cli@21');
    expect(status()).toBe('Copied');
    expect(icon()).not.toBe(copyIcon);

    await vi.advanceTimersByTimeAsync(1599);
    fixture.detectChanges();
    expect(status()).toBe('Copied');

    await vi.advanceTimersByTimeAsync(1);
    fixture.detectChanges();

    expect(status()).toBe('');
    expect(icon()).toBe(copyIcon);
  });

  it('says so when the browser doesn’t allow copying', async () => {
    writeText.mockRejectedValue(new Error('Not allowed'));
    const { fixture, button, status } = await render();

    button.click();
    await fixture.whenStable();

    expect(status()).toBe('Couldn’t copy. Select the text and copy it yourself.');
  });
});
