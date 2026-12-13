import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { PageTitle } from './core/page-title';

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
