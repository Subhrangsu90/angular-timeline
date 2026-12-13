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
  // Its content depends on the query string, which is unknown at build time.
  { path: 'compare', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Server },
];
