import { RenderMode, ServerRoute } from '@angular/ssr';
import { VERSION_IDS } from './content/models';
import { TOPICS } from './content/topics';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  {
    path: 'version/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => VERSION_IDS.map((id) => ({ id })),
  },
  { path: 'features', renderMode: RenderMode.Prerender },
  {
    path: 'features/:topic',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => TOPICS.map(({ id }) => ({ topic: id })),
  },
  // Only the form. The comparison depends on the query string, which is unknown at build time.
  { path: 'compare', renderMode: RenderMode.Prerender },
  // One page for every unknown address. scripts/finish-build.mjs turns it into 404.html.
  {
    path: '**',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => [{ '**': '404' }],
  },
];
