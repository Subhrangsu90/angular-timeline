import { inject, Service } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';

const SITE_NAME = 'Angular Timeline';
/** For the timeline and for pages without a description. The same text is in index.html. */
const SITE_DESCRIPTION =
  'The history of Angular, version by version: what each release introduced, why, and how the code changed.';

/**
 * Writes what search engines and shared links show: each route’s title with the site name, and the
 * `description` from the route’s data.
 */
@Service()
export class PageMetadata extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const page = this.buildTitle(snapshot);
    const title = page ? `${page} | ${SITE_NAME}` : SITE_NAME;
    const description = descriptionOf(snapshot.root) ?? SITE_DESCRIPTION;

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: page ?? SITE_NAME });
    this.meta.updateTag({ property: 'og:description', content: description });
  }
}

function descriptionOf(route: ActivatedRouteSnapshot): string | undefined {
  const description: unknown = route.data['description'];
  return (
    (route.firstChild && descriptionOf(route.firstChild)) ??
    (typeof description === 'string' ? description : undefined)
  );
}
