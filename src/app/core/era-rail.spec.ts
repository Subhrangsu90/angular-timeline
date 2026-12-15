import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EraRail } from './era-rail';

describe('EraRail', () => {
  async function render(inputs: Record<string, unknown> = {}) {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(EraRail);
    for (const [name, value] of Object.entries(inputs)) {
      fixture.componentRef.setInput(name, value);
    }
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    return {
      nav: element.querySelector('nav')!,
      links: [...element.querySelectorAll('a')],
      eras: [...element.querySelectorAll<HTMLElement>('[data-era]')],
    };
  }

  it('shows every version once, in one strip of five eras', async () => {
    const { nav, links, eras } = await render();

    expect(nav.getAttribute('aria-label')).toBe('All versions');
    expect(links.map((link) => link.textContent)).toEqual([
      '1',
      '2',
      '4',
      '5',
      '6',
      '7',
      '8',
      '9',
      '10',
      '11',
      '12',
      '13',
      '14',
      '15',
      '16',
      '17',
      '18',
      '19',
      '20',
      '21',
      '22',
    ]);
    expect(eras.map((era) => [era.dataset['era'], era.style.getPropertyValue('--n')])).toEqual([
      ['angularjs', '1'],
      ['rewrite', '6'],
      ['ivy', '5'],
      ['standalone', '2'],
      ['signals', '7'],
    ]);
  });

  it('names each version in full, including the visible number', async () => {
    const { links } = await render();

    expect(links[0].getAttribute('aria-label')).toBe('AngularJS 1.x');
    expect(links[20].getAttribute('aria-label')).toBe('Angular 22');
    for (const link of links) {
      expect(link.getAttribute('aria-label')).toContain(link.textContent!);
    }
  });

  it('links to each version and marks the current one', async () => {
    const { links } = await render({ current: '21' });

    expect(links[19].getAttribute('href')).toBe('/version/21');
    expect(links.filter((link) => link.hasAttribute('aria-current'))).toEqual([links[19]]);
    expect(links[19].getAttribute('aria-current')).toBe('page');
  });

  it('shows a comparison, and links each version to the comparison that ends there', async () => {
    const { nav, links } = await render({ range: { from: '17', to: '20' } });
    const numbers = (selector: string) =>
      links.filter((link) => link.matches(selector)).map((link) => link.textContent);

    expect(nav.getAttribute('aria-label')).toBe(
      'All versions. Comparing Angular 17 with Angular 20',
    );
    expect(numbers('.is-from')).toEqual(['17']);
    expect(numbers('.is-in')).toEqual(['18', '19', '20']);
    expect(numbers('[aria-current]')).toEqual([]);
    expect(links[20].getAttribute('href')).toBe('/compare?from=17&to=22');
  });

  it('names each era and its years when tall', async () => {
    const { eras } = await render({ tall: true });

    expect(eras.map((era) => era.querySelector('.name')?.textContent?.trim())).toEqual([
      'AngularJS 2012',
      'Rewrite 2016 to 2019',
      'Ivy 2020 to 2021',
      'Standalone 2022',
      'Signals 2023 to 2026',
    ]);
  });

  it('has no era names when it is not tall', async () => {
    const { nav } = await render();

    expect(nav.querySelector('.name')).toBeNull();
  });
});
