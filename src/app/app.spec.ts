import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { PageMetadata } from './core/page-metadata';
import { VersionDetail } from './features/version-detail/version-detail';

describe('App', () => {
  async function open(url: string) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        { provide: TitleStrategy, useExisting: PageMetadata },
      ],
    });
    const fixture = TestBed.createComponent(App);
    document.body.append(fixture.nativeElement);
    const router = TestBed.inject(Router);
    await router.navigateByUrl(url);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    return { element, fixture, router, heading: () => element.querySelector('h1') };
  }

  afterEach(() => localStorage.clear());

  it.each([
    ['/', 'How Angular changed', 'Angular Timeline'],
    ['/version/1', 'AngularJS 1.x', 'AngularJS 1.x | Angular Timeline'],
    ['/version/17', 'Angular 17', 'Angular 17 | Angular Timeline'],
    ['/features', 'Features over time', 'Features | Angular Timeline'],
    ['/features/forms', 'Forms', 'Forms | Angular Timeline'],
    ['/compare?from=14&to=17', 'Compare versions', 'Compare versions | Angular Timeline'],
    ['/version/3', 'Page not found', 'Page not found | Angular Timeline'],
    ['/version/99', 'Page not found', 'Page not found | Angular Timeline'],
    ['/features/unknown', 'Page not found', 'Page not found | Angular Timeline'],
    ['/nowhere', 'Page not found', 'Page not found | Angular Timeline'],
  ])('opens %s', async (url, heading, title) => {
    const page = await open(url);

    expect(page.element.querySelectorAll('h1')).toHaveLength(1);
    expect(page.heading()?.textContent).toContain(heading);
    expect(document.title).toBe(title);
  });

  it('describes each page for search engines, also after a click', async () => {
    const description = () =>
      document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content;
    const { router } = await open('/version/17');
    expect(description()).toMatch(/^Angular 17 \(2023\): Built-in control flow/);

    await router.navigateByUrl('/features/forms');
    expect(description()).toMatch(/^Forms in Angular, step by step\./);

    await router.navigateByUrl('/');
    expect(description()).toMatch(/^The history of Angular, version by version/);
    expect(document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.content).toBe(
      'Angular Timeline',
    );
  });

  it('names the address of each page, without the search or comparison', async () => {
    const address = () =>
      document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? null;
    const shared = () =>
      document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.content ?? null;
    const site = 'https://angular-timeline.vercel.app';

    const { router } = await open('/compare?from=14&to=17#whats-new');
    expect([address(), shared()]).toEqual([`${site}/compare`, `${site}/compare`]);

    await router.navigateByUrl('/nowhere');
    expect([address(), shared()]).toEqual([null, null]);

    await router.navigateByUrl('/?q=signals');
    expect([address(), shared()]).toEqual([`${site}/`, `${site}/`]);
    expect(document.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
  });

  it('lists every version on the timeline', async () => {
    const { element } = await open('/');

    expect(element.querySelectorAll('main section a[href^="/version/"]')).toHaveLength(21);
  });

  it('searches while the visitor types, and keeps the search in the address', async () => {
    const { element, fixture, router } = await open('/');
    const field = element.querySelector<HTMLInputElement>('input[type="search"]')!;

    field.value = 'typed forms ';
    field.dispatchEvent(new Event('input'));

    await vi.waitFor(() => expect(router.url).toBe('/?q=typed%20forms'));
    await vi.waitFor(() => {
      const links = element.querySelectorAll('main a[href="/version/14#typed-forms"]');
      expect(links).toHaveLength(1);
    });
    await fixture.whenStable();
    expect(field.value).toBe('typed forms ');
    expect(element.querySelector('search [role="status"]')?.textContent).toMatch(
      /^\d+ results? in \d+ versions?$/,
    );
    expect(element.querySelector('main a[href="/version/9"]')).toBeNull();
  });

  it('opens a search from the address, and clears it', async () => {
    const { element, fixture, router } = await open('/?category=forms&unstable=true');
    const fields = element.querySelectorAll<HTMLInputElement>('search input, search select');

    expect([...fields].map(({ value }) => value)).toContain('forms');
    expect(element.querySelector<HTMLInputElement>('[type="checkbox"]')?.checked).toBe(true);
    expect(element.querySelector('main a[href="/version/21#signal-forms"]')).not.toBeNull();
    expect(element.querySelector('main a[href="/version/22#signal-forms"]')).toBeNull();

    const button = element.querySelector<HTMLButtonElement>('search button')!;
    expect(button.textContent?.trim()).toBe('Clear filters');
    button.click();
    await fixture.whenStable();

    expect(router.url).toBe('/');
    expect(document.activeElement).toBe(fields[0]);
    expect(element.querySelectorAll('main section a[href^="/version/"]')).toHaveLength(21);
  });

  it('starts again when the visitor opens the timeline from the menu', async () => {
    const { element, fixture } = await open('/?q=signals');
    const link = element.querySelector<HTMLAnchorElement>('nav[aria-label="Main"] a[href="/"]')!;
    expect(link.getAttribute('aria-current')).toBe('page');

    link.click();
    await fixture.whenStable();

    expect(element.querySelector<HTMLInputElement>('input[type="search"]')?.value).toBe('');
    expect(element.querySelectorAll('main section a[href^="/version/"]')).toHaveLength(21);
  });

  it('says so when a search finds nothing', async () => {
    const { element } = await open('/?q=xyzzy');

    expect(element.querySelector('search [role="status"]')?.textContent).toContain('Nothing found');
    expect(element.querySelectorAll('main section a[href^="/version/"]')).toHaveLength(0);
  });

  it('shows how a topic changed, step by step', async () => {
    const { element } = await open('/features/forms');
    const steps = [...element.querySelectorAll('app-evolution-step')];

    expect(steps.map((step) => step.querySelector('h2')?.id)).toEqual([
      'step-1',
      'step-2',
      'step-3',
      'step-4',
    ]);
    expect(element.querySelector('nav a[href="/features/forms#step-3"]')).not.toBeNull();
    expect(steps[2].textContent).toContain('Experimental in 21');
    expect(steps[2].textContent).toContain('Stable since 22');
    expect(steps[2].querySelector('pre')?.textContent).toContain('form(this.booking');
    expect(steps[2].querySelector('a[href="/version/21#signal-forms"]')).not.toBeNull();
    expect(element.querySelector('#today')).not.toBeNull();
  });

  it('compares two versions from the address', async () => {
    const { element } = await open('/compare?from=14&to=17');
    const headings = (selector: string) =>
      [...element.querySelectorAll(selector)].map((heading) => heading.textContent?.trim());

    expect(element.querySelector('[role="status"]')?.textContent).toMatch(
      /^From Angular 14 to Angular 17: \d+ new features, \d+ breaking changes and \d+ deprecations\.$/,
    );
    expect(headings('section[aria-labelledby="upgrade"] h3')).toEqual([
      'Angular 15',
      'Angular 16',
      'Angular 17',
    ]);
    expect(element.querySelector('main a[href="/version/17#control-flow"]')).not.toBeNull();
    expect(element.querySelector('main a[href="/version/14#typed-forms"]')).toBeNull();
    expect(
      [...element.querySelectorAll('nav[aria-label="On this page"] a')].map((a) =>
        a.getAttribute('href'),
      ),
    ).toEqual(
      ['upgrade', 'breaking-changes', 'deprecations', 'whats-new'].map(
        (id) => `/compare?from=14&to=17#${id}`,
      ),
    );
  });

  it('changes the comparison with the two lists', async () => {
    const { element, fixture, router } = await open('/compare?from=14&to=17');
    const [from, to] = element.querySelectorAll('select');
    expect([from.value, to.value]).toEqual(['14', '17']);

    from.value = '19';
    from.dispatchEvent(new Event('change'));
    await fixture.whenStable();

    expect(router.url).toBe('/compare?from=19&to=22');
    expect([...to.options].map(({ value }) => value)).toEqual(['20', '21', '22']);
    expect(to.value).toBe('22');

    to.value = '20';
    to.dispatchEvent(new Event('change'));
    await fixture.whenStable();

    expect(router.url).toBe('/compare?from=19&to=20');
    expect(element.querySelector('[role="status"]')?.textContent).toContain(
      'From Angular 19 to Angular 20',
    );
  });

  it('tells the full story of a version', async () => {
    const { element } = await open('/version/17');
    const jumpLink = element.querySelector('a[href="/version/17#defer"]');
    const heading = element.querySelector('h3#defer');

    expect(jumpLink?.textContent).toBe('Deferrable views');
    expect(heading?.textContent?.trim()).toBe('Deferrable views');
    expect(
      element.querySelector('pre[aria-label="After: Deferrable views"]')?.textContent,
    ).toContain('@defer (on viewport)');
    expect(element.querySelector('#deprecations')).not.toBeNull();
  });

  it('tags features that weren’t stable, and says what became of them', async () => {
    const { element } = await open('/version/17');
    const section = (id: string) => element.querySelector(`#${id}`)?.parentElement?.textContent;

    // Built-in control flow is a highlight of 17. It was a preview, and stable in 18.
    expect(section('highlights')).toContain('Stable since 18');
    expect(section('view-transitions')).toContain('Experimental in 17');
    expect(section('view-transitions')).toContain('Stable since 22.3');
    expect(section('web-test-runner')).toContain('Removed in 22');
    expect(section('signals')).toContain('Stable in 17');
    expect(section('signals')).not.toContain('Stable since');
  });

  it('says when a feature still isn’t stable', async () => {
    const { element } = await open('/version/22');

    expect(element.querySelector('#boundary')?.parentElement?.textContent).toContain(
      'Not stable yet',
    );
  });

  it('leaves out sections that have nothing in them', async () => {
    const { element } = await open('/version/2');

    expect(element.querySelector('#breaking-changes')).not.toBeNull();
    expect(element.querySelector('#deprecations')).toBeNull();
  });

  it('lists the sections of a version page, with how many items each one has', async () => {
    const { element } = await open('/version/2');
    const contents = element.querySelectorAll(
      'nav[aria-label="On this page"] a, nav[aria-labelledby="contents-title"] a',
    );
    const lines = (from: number, to: number) =>
      [...contents].slice(from, to).map((link) => link.textContent?.replace(/\s+/g, ' ').trim());

    // The bar for narrow screens and the list next to the content have the same links.
    // Version 2 has no deprecations, so that section isn't listed.
    expect(contents).toHaveLength(14);
    expect(lines(0, 7)).toEqual([
      'Before this release',
      'Highlights',
      'All features , 13',
      'Smaller unstable APIs , 12',
      'Breaking changes , 1',
      'How to upgrade',
      'Sources',
    ]);
    expect(lines(7, 14)).toEqual(lines(0, 7));
    expect(contents[2].getAttribute('href')).toBe('/version/2#whats-new');
  });

  it('shows three highlights, each with two sentences and a link to the feature', async () => {
    const { element } = await open('/version/21');
    const items = element.querySelectorAll('#highlights + * li');

    expect([...items].map((item) => item.querySelector('a')?.getAttribute('href'))).toEqual([
      '/version/21#zoneless',
      '/version/21#signal-forms',
      '/version/21#vitest',
    ]);
    expect(items[0].querySelector('p:last-child')?.textContent?.trim()).toBe(
      'Angular now works without Zone.js from the start. A new app does not even install it.',
    );
  });

  it('groups the features by part of Angular, with only the first group open', async () => {
    const { element } = await open('/version/21');
    const groups = [...element.querySelectorAll<HTMLDetailsElement>('#whats-new ~ * details')];
    const summary = (group: HTMLDetailsElement) =>
      group.querySelector('summary')?.textContent?.replace(/\s+/g, ' ').trim();

    expect(summary(groups[0])).toBe('Components 4 features');
    expect(groups.map((group) => group.open)).toEqual(groups.map((_, i) => i === 0));
    expect(element.querySelectorAll('#whats-new ~ * h3[id]')).toHaveLength(36);
  });

  it('opens the group of a feature that a link points to', async () => {
    const { element } = await open('/version/21#signal-forms');
    const group = element.querySelector('#signal-forms')?.closest('details');

    expect(group?.open).toBe(true);
    expect(group?.querySelector('summary')?.textContent).toContain('Forms');
  });

  it('says so when the full story isn’t written', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(VersionDetail);
    fixture.componentRef.setInput('id', '22');
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('article')?.textContent).toContain('isn’t written yet');
    expect(element.querySelector('#whats-new')).toBeNull();
  });

  it('marks the current section in the main navigation', async () => {
    const { element } = await open('/features');
    const current = element.querySelectorAll('nav[aria-label="Main"] [aria-current="page"]');

    expect([...current].map((link) => link.textContent?.trim())).toEqual(['Features']);
  });

  it('moves focus to the heading after navigation, but not on first load', async () => {
    const { fixture, router, heading } = await open('/version/17');
    expect(document.activeElement).not.toBe(heading());

    await router.navigateByUrl('/version/18');
    await fixture.whenStable();

    expect(heading()?.textContent).toContain('Angular 18');
    expect(document.activeElement).toBe(heading());
  });

  it('skips to the content, past the era rail', async () => {
    const { element, heading } = await open('/version/17');

    element.querySelector<HTMLAnchorElement>('a[href="#main"]')?.click();

    expect(document.activeElement).toBe(heading());
  });

  it('opens the timeline with the tall era rail', async () => {
    const { element } = await open('/');
    const rail = element.querySelector('nav[aria-label="All versions"]');

    expect(rail?.querySelectorAll('.name b')).toHaveLength(5);
    expect(rail?.querySelectorAll('a')).toHaveLength(21);
  });

  it('hides the tall era rail during a search', async () => {
    const { element } = await open('/?q=signals');

    expect(element.querySelector('nav[aria-label="All versions"]')).toBeNull();
  });

  it('marks the open version on the era rail', async () => {
    const { element } = await open('/version/17');
    const current = element.querySelectorAll('nav[aria-label="All versions"] [aria-current]');

    expect([...current].map((link) => link.getAttribute('aria-label'))).toEqual(['Angular 17']);
  });

  it('shows the comparison on the era rail', async () => {
    const { element } = await open('/compare?from=14&to=17');
    const rail = element.querySelector('nav[aria-label^="All versions"]')!;

    expect(rail.getAttribute('aria-label')).toBe(
      'All versions. Comparing Angular 14 with Angular 17',
    );
    expect(rail.querySelector('.is-from')?.textContent).toBe('14');
    expect([...rail.querySelectorAll('.is-in')].map((link) => link.textContent)).toEqual([
      '15',
      '16',
      '17',
    ]);
  });
});
