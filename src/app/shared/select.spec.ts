import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Select, SelectOption } from './select';

@Component({
  imports: [Select],
  template: `<app-select label="Part of Angular" [options]="options" [(value)]="value" />`,
})
class Host {
  readonly options: readonly SelectOption<string>[] = [
    { value: '', label: 'All parts' },
    { value: 'forms', label: 'Forms' },
    { value: 'http', label: 'HTTP' },
  ];
  readonly value = signal('');
}

describe('Select', () => {
  async function render() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    const field = element.querySelector<HTMLElement>('[role="combobox"]')!;
    const key = async (key: string) => {
      field.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      await fixture.whenStable();
    };
    const options = () => [...element.querySelectorAll<HTMLElement>('[role="option"]')];
    return { fixture, element, field, key, options };
  }

  it('is a combobox with the visible label as its name', async () => {
    const { element, field } = await render();
    const label = element.querySelector(`#${field.getAttribute('aria-labelledby')}`);

    expect(label?.textContent).toBe('Part of Angular');
    expect(field.textContent?.trim()).toBe('All parts');
    expect(field.tabIndex).toBe(0);
    expect(field.getAttribute('aria-expanded')).toBe('false');
  });

  it('opens a list, and chooses with the arrow keys and Enter', async () => {
    const { fixture, field, key, options } = await render();

    await key('ArrowDown');
    expect(field.getAttribute('aria-expanded')).toBe('true');
    expect(options().map((option) => option.textContent?.trim())).toEqual([
      'All parts',
      'Forms',
      'HTTP',
    ]);
    expect(options()[0].getAttribute('aria-selected')).toBe('true');
    expect(field.getAttribute('aria-controls')).toBe(
      options()[0].closest('[role="listbox"]')?.id ?? null,
    );

    await key('ArrowDown');
    expect(field.getAttribute('aria-activedescendant')).toBe(options()[1].id);
    await key('Enter');

    expect(fixture.componentInstance.value()).toBe('forms');
    expect(field.getAttribute('aria-expanded')).toBe('false');
    expect(field.textContent?.trim()).toBe('Forms');
  });

  it('closes with Escape and keeps the value', async () => {
    const { fixture, field, key } = await render();

    await key('ArrowDown');
    await key('ArrowDown');
    await key('Escape');

    expect(field.getAttribute('aria-expanded')).toBe('false');
    expect(fixture.componentInstance.value()).toBe('');
  });

  it('chooses with a click', async () => {
    const { fixture, field, options } = await render();

    field.click();
    await fixture.whenStable();
    options()[2].click();
    await fixture.whenStable();

    expect(fixture.componentInstance.value()).toBe('http');
    expect(field.getAttribute('aria-expanded')).toBe('false');
  });
});
