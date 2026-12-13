import { snippetLoaders } from './generated/snippet-index';
import { VERSION_IDS } from './models';
import { Snippet } from './snippet';
import { TOPICS } from './topics';
import { ERAS, neighboursOf, VERSIONS } from './versions';

describe('versions', () => {
  it('has one entry per ID, in order', () => {
    expect(VERSIONS.map(({ id }) => id)).toEqual([...VERSION_IDS]);
  });

  it('is sorted by release date', () => {
    const dates = VERSIONS.map(({ released }) => released);

    expect(dates.every((date) => /^\d{4}-\d{2}-\d{2}$/.test(date))).toBe(true);
    expect(dates).toEqual([...dates].sort());
  });

  it('keeps each era in one unbroken run, in the same order as the era list', () => {
    const runs = VERSIONS.map(({ era }) => era).filter((era, i, all) => era !== all[i - 1]);

    expect(runs).toEqual(ERAS.map(({ id }) => id));
  });

  it('links neighbours across the missing version 3', () => {
    expect(neighboursOf('4').previous?.id).toBe('2');
    expect(neighboursOf('1').previous).toBeUndefined();
    expect(neighboursOf('22').next).toBeUndefined();
    expect(neighboursOf('3')).toEqual({});
  });
});

describe('topics', () => {
  it('has unique IDs', () => {
    expect(new Set(TOPICS.map(({ id }) => id)).size).toBe(TOPICS.length);
  });
});

describe('snippets', () => {
  const text = (snippet: Snippet) =>
    snippet.lines.map((line) => line.map(([, value]) => value).join('')).join('\n');

  it('keeps the code intact and highlights it', async () => {
    const snippets = await snippetLoaders['v17']();
    const snippet = snippets['v17/control-flow.after'];

    expect(text(snippet)).toContain('  @for (user of users; track user.id) {\n    <li>');
    expect(snippet.lines.flat().some(([kind]) => kind === 'keyword')).toBe(true);
  });

  it('belongs to a version that exists', () => {
    const versions = Object.keys(snippetLoaders).map((group) => group.replace('v', ''));

    expect(versions.filter((id) => !(VERSION_IDS as readonly string[]).includes(id))).toEqual([]);
  });
});
