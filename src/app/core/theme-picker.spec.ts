import { TestBed } from '@angular/core/testing';
import { THEME_STORAGE_KEY } from './theme';
import { ThemePicker } from './theme-picker';

describe('ThemePicker', () => {
  const root = document.documentElement;

  async function render() {
    const fixture = TestBed.createComponent(ThemePicker);
    await fixture.whenStable();
    const button = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    return {
      button,
      label: () => button.getAttribute('aria-label'),
      click: async () => {
        button.click();
        await fixture.whenStable();
      },
    };
  }

  /** jsdom has no matchMedia, so a system that prefers the dark theme is faked. */
  function systemPrefersDark() {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: (query: string) => ({
        matches: query === '(prefers-color-scheme: dark)',
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
      }),
    });
  }

  beforeEach(() => {
    localStorage.clear();
    root.removeAttribute('data-theme');
  });

  afterEach(() => {
    vi.restoreAllMocks();
    Reflect.deleteProperty(window, 'matchMedia');
  });

  it('follows a light system by default, and offers the dark theme', async () => {
    const { label } = await render();

    expect(label()).toBe('Switch to dark theme');
    expect(root.hasAttribute('data-theme')).toBe(false);
  });

  it('follows a dark system, and offers the light theme', async () => {
    systemPrefersDark();
    const { label } = await render();

    expect(label()).toBe('Switch to light theme');
  });

  it('starts from the stored choice', async () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    const { label } = await render();

    expect(label()).toBe('Switch to light theme');
  });

  it('ignores a stored value it does not know', async () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'sepia');
    const { label } = await render();

    expect(label()).toBe('Switch to dark theme');
  });

  it('applies and stores the other theme, then returns to the system theme', async () => {
    const { label, click } = await render();

    await click();
    expect(root.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    expect(label()).toBe('Switch to light theme');

    await click();
    expect(root.hasAttribute('data-theme')).toBe(false);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('system');
    expect(label()).toBe('Switch to dark theme');
  });

  it('switches a dark system to the light theme', async () => {
    systemPrefersDark();
    const { click } = await render();

    await click();

    expect(root.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
  });

  it('still applies a choice when storage is blocked', async () => {
    const { click } = await render();
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });

    await click();

    expect(root.getAttribute('data-theme')).toBe('dark');
  });
});
