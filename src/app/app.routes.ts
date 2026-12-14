import { CanMatchFn, ResolveFn, Routes } from '@angular/router';
import { evolutionLoaders } from './content/generated/evolution-index';
import { EvolutionContent } from './content/models';
import { findTopic } from './content/topics';
import { loadVersionContent, VersionContent } from './content/version-content';
import { findVersion, isVersionId, versionName } from './content/versions';

// Unknown IDs fall through to the not-found page.
const versionExists: CanMatchFn = (_route, segments) => isVersionId(segments[1].path);
const topicExists: CanMatchFn = (_route, segments) => findTopic(segments[1].path) !== undefined;

const evolution: ResolveFn<EvolutionContent | null> = ({ params }) => {
  const topic = findTopic(params['topic']);
  return topic ? evolutionLoaders[topic.id]() : null;
};

const versionContent: ResolveFn<VersionContent | null> = ({ params }) =>
  loadVersionContent(params['id']);

const versionDescription: ResolveFn<string> = ({ params }) => {
  const version = findVersion(params['id']);
  return version
    ? `${versionName(version.id)} (${version.released.slice(0, 4)}): ${version.theme}. What was new, why it was added, and how the code changed.`
    : '';
};

const topicDescription: ResolveFn<string> = ({ params }) => {
  const topic = findTopic(params['topic']);
  return topic
    ? `${topic.title} in Angular, step by step. ${topic.summary} With the code of each version, and what to use today.`
    : '';
};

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
    resolve: { content: versionContent, description: versionDescription },
    loadComponent: () =>
      import('./features/version-detail/version-detail').then((m) => m.VersionDetail),
  },
  {
    path: 'features',
    pathMatch: 'full',
    title: 'Features',
    data: {
      description:
        'Follow one part of Angular from its first version to today: components, forms, templates, change detection, state, HTTP, services, rendering and the compiler.',
    },
    loadComponent: () => import('./features/feature-evolution/topic-list').then((m) => m.TopicList),
  },
  {
    path: 'features/:topic',
    canMatch: [topicExists],
    title: ({ params }) => findTopic(params['topic'])?.title ?? '',
    resolve: { evolution, description: topicDescription },
    loadComponent: () =>
      import('./features/feature-evolution/topic-detail').then((m) => m.TopicDetail),
  },
  {
    path: 'compare',
    title: 'Compare versions',
    data: {
      description:
        'Pick two Angular versions and see how to upgrade, with every breaking change, deprecation and new feature between them.',
    },
    loadComponent: () => import('./features/compare/compare').then((m) => m.Compare),
  },
  {
    path: '**',
    title: 'Page not found',
    data: { missing: true },
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
