import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { PageTitle } from './core/page-title';
import { VersionDetail } from './features/version-detail/version-detail';

describe('App', () => {
  async function open(url: string) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        { provide: TitleStrategy, useExisting: PageTitle },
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

  it('lists every version on the timeline', async () => {
    const { element } = await open('/');

    expect(element.querySelectorAll('main a[href^="/version/"]')).toHaveLength(21);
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
    const link = element.querySelector('a[href="/version/17#view-transitions"]');
    const section = (id: string) => element.querySelector(`#${id}`)?.parentElement?.textContent;

    expect(link?.parentElement?.textContent).toContain('Experimental');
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

  it('skips to the content', async () => {
    const { element } = await open('/');

    element.querySelector<HTMLAnchorElement>('a[href="#main"]')?.click();

    expect(document.activeElement).toBe(element.querySelector('main'));
  });
});
