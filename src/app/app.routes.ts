import { CanMatchFn, ResolveFn, Routes } from '@angular/router';
import { evolutionLoaders } from './content/generated/evolution-index';
import { EvolutionContent } from './content/models';
import { findTopic } from './content/topics';
import { loadVersionContent, VersionContent } from './content/version-content';
import { isVersionId, versionName } from './content/versions';

// Unknown IDs fall through to the not-found page.
const versionExists: CanMatchFn = (_route, segments) => isVersionId(segments[1].path);
const topicExists: CanMatchFn = (_route, segments) => findTopic(segments[1].path) !== undefined;

const evolution: ResolveFn<EvolutionContent | null> = ({ params }) => {
  const topic = findTopic(params['topic']);
  return topic ? evolutionLoaders[topic.id]() : null;
};

const versionContent: ResolveFn<VersionContent | null> = ({ params }) =>
  loadVersionContent(params['id']);

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/timeline/timeline').then((m) => m.Timeline),
  },
  {
    path: 'version/:id',
    canMatch: [versionExists],
    title: ({ params }) => (isVersionId(params['id']) ? versionName(params['id']) : ''),
    resolve: { content: versionContent },
    loadComponent: () =>
      import('./features/version-detail/version-detail').then((m) => m.VersionDetail),
  },
  {
    path: 'features',
    pathMatch: 'full',
    title: 'Features',
    loadComponent: () => import('./features/feature-evolution/topic-list').then((m) => m.TopicList),
  },
  {
    path: 'features/:topic',
    canMatch: [topicExists],
    title: ({ params }) => findTopic(params['topic'])?.title ?? '',
    resolve: { evolution },
    loadComponent: () =>
      import('./features/feature-evolution/topic-detail').then((m) => m.TopicDetail),
  },
  {
    path: 'compare',
    title: 'Compare versions',
    loadComponent: () => import('./features/compare/compare').then((m) => m.Compare),
  },
  {
    path: '**',
    title: 'Page not found',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
