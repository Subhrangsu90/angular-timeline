import { TestBed } from '@angular/core/testing';
import { THEME_STORAGE_KEY } from './theme';
import { ThemePicker } from './theme-picker';

describe('ThemePicker', () => {
  const root = document.documentElement;

  async function render() {
    const fixture = TestBed.createComponent(ThemePicker);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    return {
      fixture,
      option: (value: string) => element.querySelector<HTMLInputElement>(`[value="${value}"]`)!,
    };
  }

  beforeEach(() => {
    localStorage.clear();
    root.removeAttribute('data-theme');
  });

  afterEach(() => vi.restoreAllMocks());

  it('follows the system by default', async () => {
    const { option } = await render();

    expect(option('system').checked).toBe(true);
  });

  it('starts from the stored choice', async () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    const { option } = await render();

    expect(option('dark').checked).toBe(true);
  });

  it('ignores a stored value it does not know', async () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'sepia');
    const { option } = await render();

    expect(option('system').checked).toBe(true);
  });

  it('applies and stores a choice, then returns to the system theme', async () => {
    const { option } = await render();

    option('dark').click();
    expect(root.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');

    option('system').click();
    expect(root.hasAttribute('data-theme')).toBe(false);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('system');
  });

  it('still applies a choice when storage is blocked', async () => {
    const { option } = await render();
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });

    option('light').click();

    expect(root.getAttribute('data-theme')).toBe('light');
  });
});
