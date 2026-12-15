import { searchIndex } from '../../content/generated/search-index';
import { SearchEntry, VersionId } from '../../content/models';
import {
  describeNothingFound,
  emptyFilter,
  isFiltered,
  isSameFilter,
  readFilter,
  search,
  TimelineFilter,
  toQueryParams,
} from './search';

const feature = (version: VersionId, title: string, more: Partial<SearchEntry> = {}) =>
  ({
    kind: 'feature',
    version,
    title,
    anchor: 'a',
    terms: [],
    category: 'components',
    since: version,
    stability: 'stable',
    ...more,
  }) satisfies SearchEntry;

const entries: readonly SearchEntry[] = [
  feature('2', 'Components replace controllers', { terms: ['$scope'] }),
  feature('12', 'Libraries are published with Ivy', { category: 'tooling' }),
  feature('17', 'Signal inputs', {
    since: '17.1',
    stability: 'preview',
    terms: ['input.required()', '@Input'],
  }),
  {
    kind: 'small-api',
    version: '17',
    title: '`afterRender()`',
    anchor: 'small-apis',
    terms: [],
    since: '17',
    stability: 'experimental',
  },
  {
    kind: 'deprecation',
    version: '20',
    title: '`*ngIf` and `*ngFor`',
    anchor: 'deprecations',
    terms: ['@if'],
  },
];

function titles(filter: Partial<TimelineFilter>): string[] {
  return [...search(entries, { ...emptyFilter, ...filter }).values()]
    .flat()
    .map(({ entry }) => entry.title);
}

describe('search', () => {
  it('finds a part of a title, in upper or lower case', () => {
    expect(titles({ text: 'COMPON' })).toEqual(['Components replace controllers']);
  });

  it('finds one and many', () => {
    expect(titles({ text: 'signals' })).toEqual(['Signal inputs']);
    expect(titles({ text: 'librarie' })).toEqual(['Libraries are published with Ivy']);
  });

  it('finds the parts of a name in code, but not the middle of a word', () => {
    expect(titles({ text: 'render' })).toEqual(['`afterRender()`']);
    expect(titles({ text: 'if' })).toEqual(['`*ngIf` and `*ngFor`']);
    expect(titles({ text: 'placed' })).toEqual([]);
    expect(titles({ text: 'ponents' })).toEqual([]);
  });

  it('finds titles with code in them', () => {
    expect(titles({ text: '*ngif and' })).toEqual(['`*ngIf` and `*ngFor`']);
  });

  it('says which code word matched when the title doesn’t explain it', () => {
    const [result] = search(entries, { ...emptyFilter, text: 'signal @input' }).get('17') ?? [];

    expect(result.entry.title).toBe('Signal inputs');
    expect(result.mentions).toEqual(['@Input']);
  });

  it('needs every word to match', () => {
    expect(titles({ text: 'signal ivy' })).toEqual([]);
  });

  it('finds a version by its whole number', () => {
    expect(titles({ text: '2' })).toEqual(['Components replace controllers']);
    expect(titles({ text: 'angular 12' })).toEqual(['Libraries are published with Ivy']);
    expect(titles({ text: 'v17.1' })).toEqual(['Signal inputs']);
  });

  it('filters by category', () => {
    expect(titles({ category: 'tooling' })).toEqual(['Libraries are published with Ivy']);
  });

  it('filters by stability, and leaves out changes that have none', () => {
    expect(titles({ unstable: true })).toEqual(['Signal inputs', '`afterRender()`']);
  });

  it('combines all filters', () => {
    expect(titles({ text: 'input', category: 'components', unstable: true })).toEqual([
      'Signal inputs',
    ]);
    expect(titles({ text: 'input', category: 'tooling', unstable: true })).toEqual([]);
  });

  it('groups the results by version, oldest first', () => {
    const results = search([...entries].reverse(), { ...emptyFilter, unstable: true });

    expect([...results.keys()]).toEqual(['17']);
    expect(results.get('17')).toHaveLength(2);
    expect([...search(entries, { ...emptyFilter, category: 'components' }).keys()]).toEqual([
      '2',
      '17',
    ]);
  });

  it('finds the theme of a version, but not together with another filter', () => {
    const ie11 = { ...emptyFilter, text: 'ie11' };

    expect([...search(entries, ie11)]).toEqual([['13', []]]);
    expect(search(entries, { ...ie11, category: 'tooling' }).size).toBe(0);
  });
});

describe('a search without results', () => {
  it('repeats the search, and suggests the one filter to drop', () => {
    const hint = (filter: Partial<TimelineFilter>) =>
      describeNothingFound({ ...emptyFilter, ...filter });

    expect(hint({ text: ' signls ', category: 'forms' })).toEqual({
      title: 'Nothing found for “signls”',
      hint: 'Try a shorter word, or search in all parts of Angular.',
    });
    expect(hint({ text: 'signls', unstable: true }).hint).toBe(
      'Try a shorter word, or include stable features.',
    );
    expect(hint({ text: 'signls', category: 'forms', unstable: true }).hint).toBe(
      'Try a shorter word, or fewer filters.',
    );
    expect(hint({ text: 'signls' }).hint).toBe('Try a shorter word, or a different one.');
    expect(hint({ category: 'forms', unstable: true })).toEqual({
      title: 'Nothing found',
      hint: 'Try fewer filters.',
    });
  });
});

describe('the filter in the address', () => {
  it('reads back what it writes', () => {
    const filter: TimelineFilter = { text: '@if', category: 'templates', unstable: true };
    const { q, category, unstable } = toQueryParams(filter);

    expect(readFilter(q, category, String(unstable))).toEqual(filter);
  });

  it('leaves out everything that is empty', () => {
    expect(Object.values(toQueryParams({ ...emptyFilter, text: '  ' }))).toEqual([
      undefined,
      undefined,
      undefined,
    ]);
  });

  it('ignores values that make no sense', () => {
    expect(readFilter(undefined, 'nonsense', 'maybe')).toEqual(emptyFilter);
    expect(readFilter(['a', 'b'], ['forms', 'http'], undefined)).toEqual({
      text: 'a',
      category: 'forms',
      unstable: false,
    });
  });

  it('ignores spaces around the text', () => {
    expect(isSameFilter({ ...emptyFilter, text: 'a ' }, { ...emptyFilter, text: 'a' })).toBe(true);
    expect(isFiltered({ ...emptyFilter, text: ' ' })).toBe(false);
  });
});

describe('the search index', () => {
  const find = (text: string) =>
    [...search(searchIndex, { ...emptyFilter, text }).values()]
      .flat()
      .map(({ entry }) => `${entry.version}#${entry.anchor}`);

  it.each([
    ['typed forms', '14#typed-forms'],
    ['signal forms', '22#signal-forms'],
    ['OnPush', '22#on-push'],
    ['hydration', '16#hydration'],
    ['signals', '20#stable-signals'],
    ['angularjs 1', '1#two-way-binding'],
    ['subscriptions', '16#take-until-destroyed'],
    ['lazy loading', '8#lazy-import'],
    ['@defer', '17#defer'],
    ['providedIn', '6#provided-in'],
    ['zoneless 18', '18#zoneless'],
    ['*ngIf', '20#deprecations'],
    ['View Engine 13', '13#breaking-changes'],
  ])('finds %s', (text, place) => {
    expect(find(text)).toContain(place);
  });
});
