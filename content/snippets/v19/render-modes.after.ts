import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Ready-made files, written by the build.
  {
    path: 'products/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => [
      { id: '1' },
      { id: '2' },
    ],
  },
  // Only in the browser.
  { path: 'editor', renderMode: RenderMode.Client },
  // New for each visit.
  { path: '**', renderMode: RenderMode.Server },
];
