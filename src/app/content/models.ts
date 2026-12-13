import type { SnippetId } from './generated/snippet-index';

export type { SnippetId };

/** Every version with its own page, oldest first. Angular 3 was never released. */
export const VERSION_IDS = [
  '1',
  '2',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
  '13',
  '14',
  '15',
  '16',
  '17',
  '18',
  '19',
  '20',
  '21',
  '22',
] as const;

export type VersionId = (typeof VERSION_IDS)[number];

export type EraId = 'angularjs' | 'rewrite' | 'ivy' | 'standalone' | 'signals';

export type Category =
  | 'components'
  | 'templates'
  | 'forms'
  | 'reactivity'
  | 'http'
  | 'routing'
  | 'rendering'
  | 'di'
  | 'tooling'
  | 'testing';

export type Stability = 'experimental' | 'preview' | 'stable' | 'deprecated' | 'removed';

export interface Era {
  readonly id: EraId;
  readonly name: string;
  readonly summary: string;
}

/** Small: loaded with the timeline. */
export interface VersionSummary {
  readonly id: VersionId;
  /** ISO date, for example `2023-11-08`. */
  readonly released: string;
  readonly era: EraId;
  readonly theme: string;
  readonly categories: readonly Category[];
  /** Shown on the timeline after this version, for example to explain a skipped number. */
  readonly note?: { readonly text: string; readonly source: Source };
}

/**
 * Large: lazy-loaded for each version page. In sentences and in the titles of changes, text between
 * backticks is shown as code.
 */
export interface VersionDetail {
  readonly id: VersionId;
  /** Paragraphs that describe the situation before this release. */
  readonly background: readonly string[];
  /** Includes every experimental or preview feature that arrived in this version. */
  readonly features: readonly Feature[];
  /** Unstable APIs too small for a feature of their own. */
  readonly smallApis: readonly SmallApi[];
  readonly breakingChanges: readonly Change[];
  readonly deprecations: readonly Change[];
  readonly upgrade: Upgrade;
  readonly sources: readonly Source[];
}

export interface Feature {
  readonly id: string;
  readonly title: string;
  /** The release this change arrived in, for example `17` or `17.1`. */
  readonly since: string;
  /** Its status in this version, not its status today. */
  readonly stability: Stability;
  /** What happened to it since, if it wasn't stable yet. Leave it out while it still isn't. */
  readonly later?: { readonly stability: 'stable' | 'removed'; readonly since: string };
  readonly category: Category;
  readonly what: string;
  readonly why: string;
  readonly before?: SnippetId;
  readonly after: SnippetId;
  readonly sources: readonly Source[];
}

export interface SmallApi {
  readonly title: string;
  readonly detail: string;
  readonly since: string;
  readonly stability: Stability;
}

export interface Change {
  readonly title: string;
  readonly detail: string;
  /** What to use or do instead. */
  readonly replacement?: string;
}

export interface Upgrade {
  readonly summary: string;
  readonly command?: string;
  readonly guide: Source;
}

export interface Source {
  readonly title: string;
  readonly url: string;
  /** Only `article` is unofficial. Every feature needs at least one official source. */
  readonly kind: 'changelog' | 'blog' | 'docs' | 'article';
}

export interface Topic {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
}
