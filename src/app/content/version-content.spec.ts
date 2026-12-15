import { snippetLoaders } from './generated/snippet-index';
import { VersionDetail } from './models';
import { detailLoaders, loadVersionContent } from './version-content';
import { VERSIONS } from './versions';

/** IDs the version page gives to its own sections. A feature must not reuse one. */
const pageSections = [
  'background',
  'highlights',
  'whats-new',
  'small-apis',
  'breaking-changes',
  'deprecations',
  'upgrade',
  'sources',
];

const proseOf = ({
  background,
  features,
  smallApis,
  breakingChanges,
  deprecations,
  upgrade,
}: VersionDetail) => [
  ...background,
  ...features.flatMap(({ what, why }) => [what, why]),
  ...smallApis.flatMap(({ title, detail }) => [title, detail]),
  ...[...breakingChanges, ...deprecations].flatMap((change) => [
    change.title,
    change.detail,
    change.replacement ?? '',
  ]),
  upgrade.summary,
];

describe('loadVersionContent', () => {
  it('returns null for an unknown version', async () => {
    expect(await loadVersionContent('3')).toBeNull();
  });

  it('tells the full story of every version', () => {
    expect(Object.keys(detailLoaders).sort()).toEqual(VERSIONS.map(({ id }) => id).sort());
  });

  it('covers every version that has snippets', () => {
    expect(
      Object.keys(detailLoaders)
        .map((id) => `v${id}`)
        .sort(),
    ).toEqual(Object.keys(snippetLoaders).sort());
  });
});

describe.each(Object.keys(detailLoaders))('content of version %s', (id) => {
  const load = async () => {
    const content = await loadVersionContent(id);
    if (!content) {
      throw new Error(`Version ${id} has no content`);
    }
    return content;
  };

  it('belongs to that version', async () => {
    expect((await load()).detail.id).toBe(id);
  });

  it('uses each of its snippets exactly once', async () => {
    const { detail, snippets } = await load();
    const used = detail.features.flatMap(({ before, after }) =>
      before ? [before, after] : [after],
    );

    expect([...used].sort()).toEqual(Object.keys(snippets).sort());
  });

  it('has unique feature IDs that don’t clash with the page', async () => {
    const ids = [...pageSections, ...(await load()).detail.features.map((feature) => feature.id)];

    expect(new Set(ids).size).toBe(ids.length);
  });

  it('highlights three different features of this version', async () => {
    const { highlights, features } = (await load()).detail;
    const ids = features.map((feature) => feature.id);

    expect(new Set(highlights).size).toBe(3);
    expect(highlights.filter((id) => !ids.includes(id))).toEqual([]);
  });

  it('gives every feature an official source', async () => {
    const unsourced = (await load()).detail.features.filter(
      ({ sources }) => !sources.some(({ kind }) => kind !== 'article'),
    );

    expect(unsourced).toEqual([]);
  });

  it('only says what happened later to features that weren’t stable', async () => {
    const wrong = (await load()).detail.features.filter(
      ({ stability, later }) => stability === 'stable' && later,
    );

    expect(wrong).toEqual([]);
  });

  it('gives each change the version it arrived in', async () => {
    const { features, smallApis } = (await load()).detail;
    const elsewhere = [...features, ...smallApis].filter(({ since }) => since.split('.')[0] !== id);

    expect(elsewhere).toEqual([]);
  });

  it('closes every backtick', async () => {
    const unclosed = proseOf((await load()).detail).filter(
      (text) => text.split('`').length % 2 === 0,
    );

    expect(unclosed).toEqual([]);
  });
});
