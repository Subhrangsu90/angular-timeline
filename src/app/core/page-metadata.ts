import { DOCUMENT, inject, Service } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';

/** Where the site is published. The sitemap and robots.txt take the address from here too. */
const SITE_URL = 'https://angular-timeline.vercel.app';
const SITE_NAME = 'Angular Timeline';
/** For the timeline and for pages without a description. The same text is in index.html. */
const SITE_DESCRIPTION =
  'The history of Angular, version by version: what each release introduced, why, and how the code changed.';

/**
 * Writes what search engines and shared links show: each route’s title with the site name, the
 * `description` from the route’s data, and the address of the page. Routes with `missing: true` in
 * their data have no address.
 */
@Service()
export class PageMetadata extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const page = this.buildTitle(snapshot);
    const title = page ? `${page} | ${SITE_NAME}` : SITE_NAME;
    const data = findData(snapshot.root, 'description');
    const description = typeof data === 'string' ? data : SITE_DESCRIPTION;

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: page ?? SITE_NAME });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:image', content: `${SITE_URL}/share.png` });
    this.setAddress(findData(snapshot.root, 'missing') ? undefined : addressOf(snapshot.url));
  }

  private setAddress(address: string | undefined): void {
    const link = this.document.querySelector('link[rel="canonical"]');
    if (!address) {
      link?.remove();
      this.meta.removeTag('property="og:url"');
      return;
    }
    const canonical = link ?? this.document.head.appendChild(this.document.createElement('link'));
    canonical.setAttribute('rel', 'canonical');
    canonical.setAttribute('href', address);
    this.meta.updateTag({ property: 'og:url', content: address });
  }
}

/** A search or a comparison is another view of the same page, so the query is left out. */
function addressOf(url: string): string {
  const path = url.split(/[?#]/, 1)[0];
  return `${SITE_URL}${path || '/'}`;
}

/** The value from the innermost route that has one. */
function findData(route: ActivatedRouteSnapshot, key: string): unknown {
  return (route.firstChild && findData(route.firstChild, key)) ?? route.data[key];
}
