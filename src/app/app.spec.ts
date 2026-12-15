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

  it('lists the newest era and version first', async () => {
    const { element } = await open('/');
    const links = [...element.querySelectorAll('main section a[href^="/version/"]')];
    const eras = [...element.querySelectorAll('main section h2')];

    expect(links.map((link) => link.getAttribute('href')?.slice('/version/'.length))).toEqual([
      ...['22', '21', '20', '19', '18', '17', '16', '15', '14', '13', '12', '11', '10', '9'],
      ...['8', '7', '6', '5', '4', '2', '1'],
    ]);
    expect(eras.map((heading) => heading.textContent?.trim())).toEqual([
      'Signals',
      'Standalone',
      'Ivy',
      'Rewrite',
      'AngularJS',
    ]);
  });

  it('says how big each release is, and explains the missing Angular 3 before Angular 2', async () => {
    const { element } = await open('/');
    const row = element.querySelector('main section a[href="/version/21"]');
    const items = [...element.querySelectorAll('section[data-era="rewrite"] li')];
    const note = items.findIndex((item) => item.textContent?.includes('There is no Angular 3'));

    expect(row?.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      '21Angular 21: Zoneless by default, and the first Signal Forms . 36 features, 18 breaking changes November 2025',
    );
    expect(items[note - 1].querySelector('a')?.getAttribute('href')).toBe('/version/4');
    expect(items[note + 1].querySelector('a')?.getAttribute('href')).toBe('/version/2');
  });

  it('opens the latest version from the introduction, and hides it during a search', async () => {
    const { element, fixture, router } = await open('/');
    const primary = () => element.querySelector('main a.button-primary');

    expect(primary()?.textContent?.trim()).toBe('See what’s new in Angular 22');
    expect(primary()?.getAttribute('href')).toBe('/version/22');

    await router.navigateByUrl('/?q=signals');
    await fixture.whenStable();

    expect(primary()).toBeNull();
    expect(element.querySelector('h1')?.textContent).toContain('How Angular changed');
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
    const fields = element.querySelectorAll<HTMLInputElement>('search input');
    const category = element.querySelector('search [role="combobox"]');

    expect(category?.textContent?.trim()).toBe('Forms');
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
    const { element, fixture, router } = await open('/?q=xyzzy&category=forms');
    const buttons = () =>
      [...element.querySelectorAll<HTMLButtonElement>('main button')].filter(
        (button) => button.textContent?.trim() === 'Clear filters',
      );

    expect(element.querySelector('search [role="status"]')?.textContent).toBe(
      'Nothing found for “xyzzy”. Try a shorter word, or search in all parts of Angular.',
    );
    expect(element.querySelector('main h2')?.textContent?.trim()).toBe('Nothing found for “xyzzy”');
    expect(element.querySelectorAll('main section a[href^="/version/"]')).toHaveLength(0);
    // One button, below the message.
    expect(buttons()).toHaveLength(1);
    expect(buttons()[0].closest('search')).toBeNull();

    buttons()[0].click();
    await fixture.whenStable();

    expect(router.url).toBe('/');
    expect(document.activeElement).toBe(element.querySelector('input[type="search"]'));
    expect(element.querySelectorAll('main section a[href^="/version/"]')).toHaveLength(21);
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
    expect(steps.map((step) => step.querySelector('h2')?.textContent?.trim())[2]).toBe(
      'Angular 21: A form around your own data',
    );
    expect(element.querySelector('main')?.textContent).toContain(
      'Changed in versions 2, 14, 21 and 22',
    );
    // What to use today comes before the history.
    const today = element.querySelector('#today')!;
    expect(today.compareDocumentPosition(steps[0]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(steps[2].textContent).toContain('Experimental in 21');
    expect(steps[2].textContent).toContain('Stable since 22');
    expect(steps[2].querySelector('pre')?.textContent).toContain('form(this.booking');
    expect(steps[2].querySelector('a[href="/version/21#signal-forms"]')).not.toBeNull();
    expect(element.querySelector('#today')).not.toBeNull();
  });

  it('follows working with AI from the MCP server to WebMCP', async () => {
    const { element } = await open('/features/ai');
    const steps = [...element.querySelectorAll('app-evolution-step')];

    expect(element.querySelector('h1')?.textContent?.trim()).toBe('Working with AI');
    expect(element.querySelector('main')?.textContent).toContain(
      'Changed in versions 20, 21 and 22',
    );
    expect(steps.map((step) => step.querySelector('h2')?.textContent?.trim())).toEqual([
      'Angular 20: Your AI tool can ask the CLI',
      'Angular 20: Rules in the app itself',
      'Angular 21: Tools that do the work',
      'Angular 22: Tools for agents in the browser',
    ]);
    expect(steps[0].textContent).toContain('Stable since 22');
    // A smaller API has no example, and its link opens the list of smaller APIs.
    expect(steps[2].querySelector('pre')).toBeNull();
    expect(steps[2].querySelector('a[href="/version/21#small-apis"]')).not.toBeNull();
    expect(steps[3].querySelector('pre')?.textContent).toContain('provideExperimentalWebMcpTools');
  });

  it('compares two versions from the address', async () => {
    const { element } = await open('/compare?from=14&to=17');
    const headings = (selector: string) =>
      [...element.querySelectorAll(selector)].map((heading) => heading.textContent?.trim());

    expect(element.querySelector('[role="status"]')?.textContent).toMatch(
      /^From Angular 14 to Angular 17: \d+ new features, \d+ breaking changes and \d+ deprecations\.$/,
    );
    expect(headings('section[aria-labelledby="upgrade"] h3')).toEqual([
      'Update to Angular 15',
      'Update to Angular 16',
      'Update to Angular 17',
    ]);
    expect(headings('section[aria-labelledby="breaking-changes"] h3:not([aria-level])')).toEqual([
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
    const [from, to] = element.querySelectorAll<HTMLElement>('[role="combobox"]');
    const options = () => [...element.querySelectorAll<HTMLElement>('[role="option"]')];
    const choose = async (field: HTMLElement, name: string) => {
      field.click();
      await fixture.whenStable();
      options()
        .find((option) => option.textContent?.trim() === name)!
        .click();
      await fixture.whenStable();
    };
    expect([from, to].map((field) => field.textContent?.trim())).toEqual([
      'Angular 14',
      'Angular 17',
    ]);

    await choose(from, 'Angular 19');

    expect(router.url).toBe('/compare?from=19&to=22');
    expect(to.textContent?.trim()).toBe('Angular 22');
    to.click();
    await fixture.whenStable();
    expect(options().map((option) => option.textContent?.trim())).toEqual([
      'Angular 20',
      'Angular 21',
      'Angular 22',
    ]);
    to.click();
    await fixture.whenStable();

    await choose(to, 'Angular 20');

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

  it('shows the first five breaking changes, and the rest after a click', async () => {
    const { element, fixture } = await open('/version/21');
    const section = element.querySelector('section[aria-labelledby="breaking-changes"]')!;
    const changes = () => section.querySelectorAll('li h3');
    const button = section.querySelector<HTMLButtonElement>('button')!;

    expect(changes()).toHaveLength(5);
    expect(button.textContent?.trim()).toBe('Show all 18 breaking changes');

    button.click();
    await fixture.whenStable();

    expect(changes()).toHaveLength(18);
    expect(section.querySelector('button')).toBeNull();
    await vi.waitFor(() => expect(document.activeElement).toBe(changes()[5]));
  });

  it('shows every breaking change when a link points to them', async () => {
    const { element } = await open('/version/21#breaking-changes');
    const section = element.querySelector('section[aria-labelledby="breaking-changes"]')!;

    expect(section.querySelectorAll('li h3')).toHaveLength(18);
    expect(section.querySelector('button')).toBeNull();
  });

  it('lists each topic with the versions that changed it', async () => {
    const { element } = await open('/features');
    const forms = element.querySelector('main a[href="/features/forms"]');
    const squares = forms?.querySelectorAll('app-version-path [aria-hidden] [data-era]');

    expect(element.querySelectorAll('main ul a[href^="/features/"]')).toHaveLength(10);
    expect(forms?.textContent?.replace(/\s+/g, ' ')).toContain(
      'Forms From untyped form groups to Signal Forms. Changed in versions 2, 14, 21 and 22',
    );
    expect([...(squares ?? [])].map((square) => square.getAttribute('style'))).toEqual([
      'grid-column: 2;',
      'grid-column: 13;',
      'grid-column: 20;',
      'grid-column: 21;',
    ]);
  });

  it('puts the update command in the version header and in the upgrade section', async () => {
    const { element } = await open('/version/21');
    const header = element.querySelector('article > header')!;
    const commands = [...element.querySelectorAll('app-command code')];

    expect(header.textContent).toContain('Update from Angular 20');
    expect(header.querySelector('app-command code')?.textContent).toBe(
      'ng update @angular/core@21 @angular/cli@21',
    );
    expect(commands).toHaveLength(2);
    expect(element.querySelector('section[aria-labelledby="upgrade"] app-command')).not.toBeNull();
  });

  it('offers to install AngularJS, because there is nothing to update from', async () => {
    const { element } = await open('/version/1');
    const header = element.querySelector('article > header')!;

    expect(header.textContent).toContain('Install');
    expect(header.querySelector('app-command code')?.textContent).toBe('npm install angular@1.8');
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
