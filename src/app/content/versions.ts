import { Era, VERSION_IDS, VersionId, VersionSummary } from './models';

/** Oldest first. */
export const ERAS: readonly Era[] = [
  {
    id: 'angularjs',
    name: 'AngularJS',
    summary: 'Declarative templates replace hand-written DOM updates.',
  },
  {
    id: 'rewrite',
    name: 'Rewrite',
    summary: 'A new framework built from components and TypeScript.',
  },
  {
    id: 'ivy',
    name: 'Ivy',
    summary: 'A new compiler takes over and the old one is removed.',
  },
  {
    id: 'standalone',
    name: 'Standalone',
    summary: 'Components stop needing NgModules.',
  },
  {
    id: 'signals',
    name: 'Signals',
    summary: 'Angular learns exactly what changed and drops Zone.js.',
  },
];

/** Oldest first. Dates come from the npm registry, except AngularJS, which uses its changelog. */
export const VERSIONS: readonly VersionSummary[] = [
  {
    id: '1',
    released: '2012-06-13',
    era: 'angularjs',
    theme: 'Two-way binding and directives',
    categories: ['templates', 'di'],
  },
  {
    id: '2',
    released: '2016-09-15',
    era: 'rewrite',
    theme: 'A full rewrite around components and TypeScript',
    categories: ['components', 'di', 'tooling'],
    note: {
      text: 'There is no Angular 3. The router package was already at version 3, so every package moved to 4 together.',
      source: {
        title: 'Angular blog, December 2016 (Internet Archive)',
        url: 'https://web.archive.org/web/20171224235925/http://angularjs.blogspot.com/2016/12/ok-let-me-explain-its-going-to-be.html',
        kind: 'blog',
      },
    },
  },
  {
    id: '4',
    released: '2017-03-23',
    era: 'rewrite',
    theme: 'An else for ngIf, and animations in their own package',
    categories: ['templates', 'http'],
  },
  {
    id: '5',
    released: '2017-11-01',
    era: 'rewrite',
    theme: 'Form validation that can wait for blur or submit',
    categories: ['forms', 'tooling'],
  },
  {
    id: '6',
    released: '2018-05-03',
    era: 'rewrite',
    theme: 'Unused services drop out of the bundle',
    categories: ['di', 'tooling'],
  },
  {
    id: '7',
    released: '2018-10-18',
    era: 'rewrite',
    theme: 'Virtual scrolling, and drag and drop',
    categories: ['components', 'tooling'],
  },
  {
    id: '8',
    released: '2019-05-28',
    era: 'rewrite',
    theme: 'Lazy routes use standard import()',
    categories: ['routing', 'tooling'],
  },
  {
    id: '9',
    released: '2020-02-06',
    era: 'ivy',
    theme: 'Ivy becomes the default compiler',
    categories: ['tooling', 'di'],
  },
  {
    id: '10',
    released: '2020-06-24',
    era: 'ivy',
    theme: 'New projects leave older browsers behind',
    categories: ['tooling'],
  },
  {
    id: '11',
    released: '2020-11-11',
    era: 'ivy',
    theme: 'Fonts are inlined for a faster first load',
    categories: ['tooling', 'rendering'],
  },
  {
    id: '12',
    released: '2021-05-12',
    era: 'ivy',
    theme: 'Production builds by default',
    categories: ['tooling', 'templates'],
  },
  {
    id: '13',
    released: '2021-11-03',
    era: 'ivy',
    theme: 'View Engine and IE11 support are removed',
    categories: ['tooling', 'components'],
  },
  {
    id: '14',
    released: '2022-06-02',
    era: 'standalone',
    theme: 'Typed forms and the first standalone components',
    categories: ['forms', 'components', 'routing'],
  },
  {
    id: '15',
    released: '2022-11-16',
    era: 'standalone',
    theme: 'Standalone APIs become stable',
    categories: ['components', 'rendering'],
  },
  {
    id: '16',
    released: '2023-05-03',
    era: 'signals',
    theme: 'Signals arrive',
    categories: ['reactivity', 'components', 'rendering'],
  },
  {
    id: '17',
    released: '2023-11-08',
    era: 'signals',
    theme: 'Built-in control flow, @defer and esbuild',
    categories: ['templates', 'rendering', 'reactivity', 'tooling'],
  },
  {
    id: '18',
    released: '2024-05-22',
    era: 'signals',
    theme: 'First experiments without Zone.js',
    categories: ['reactivity', 'templates', 'rendering'],
  },
  {
    id: '19',
    released: '2024-11-19',
    era: 'signals',
    theme: 'Standalone by default, and signals that load data',
    categories: ['components', 'reactivity', 'rendering', 'http'],
  },
  {
    id: '20',
    released: '2025-05-28',
    era: 'signals',
    theme: 'More of the signals toolkit becomes stable',
    categories: ['reactivity', 'rendering', 'templates'],
  },
  {
    id: '21',
    released: '2025-11-19',
    era: 'signals',
    theme: 'Zoneless by default, and the first Signal Forms',
    categories: ['reactivity', 'forms', 'testing', 'components'],
  },
  {
    id: '22',
    released: '2026-06-03',
    era: 'signals',
    theme: 'Signal Forms are stable and OnPush is the default',
    categories: ['forms', 'reactivity', 'di', 'http', 'rendering'],
  },
];

const versionsById = new Map<string, VersionSummary>(VERSIONS.map((v) => [v.id, v]));

export function isVersionId(value: string): value is VersionId {
  return (VERSION_IDS as readonly string[]).includes(value);
}

export function findVersion(id: string): VersionSummary | undefined {
  return versionsById.get(id);
}

/** Versions up to 1.x are called AngularJS. Everything after is Angular. */
export function versionName(id: VersionId): string {
  return id === '1' ? 'AngularJS 1.x' : `Angular ${id}`;
}

export interface Neighbours {
  readonly previous?: VersionSummary;
  readonly next?: VersionSummary;
}

export function neighboursOf(id: string): Neighbours {
  const index = VERSIONS.findIndex((v) => v.id === id);
  return index < 0 ? {} : { previous: VERSIONS[index - 1], next: VERSIONS[index + 1] };
}
