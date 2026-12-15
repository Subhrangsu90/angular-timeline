import { evolutions } from './evolutions';
import { evolutionLoaders, evolutionPaths } from './generated/evolution-index';
import { searchIndex } from './generated/search-index';
import { VERSION_IDS } from './models';
import { TOPICS } from './topics';
import { detailLoaders } from './version-content';

describe('evolutions', () => {
  it('tells the story of every topic', () => {
    expect(Object.keys(evolutionLoaders).sort()).toEqual(TOPICS.map(({ id }) => id).sort());
  });

  it.each(TOPICS.map(({ id }) => id))('%s goes forward in time and has code', async (id) => {
    const { steps, today } = await evolutionLoaders[id]();
    const positions = evolutionPaths[id].map((version) => VERSION_IDS.indexOf(version));

    expect(steps).toHaveLength(evolutions[id].steps.length);
    expect(steps.length).toBeGreaterThan(2);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    // Deprecations and smaller APIs have no example on their version page either.
    const withoutCode = ['deprecations', 'small-apis'];
    expect(
      steps.filter(({ snippet, anchor }) => !snippet && !withoutCode.includes(anchor!)),
    ).toEqual([]);
    expect([...steps.map(({ text }) => text), today].join('').split('`').length % 2).toBe(1);
  });

  it('takes the status from the version page', async () => {
    const { steps } = await evolutionLoaders['forms']();

    expect(steps[2]).toMatchObject({
      version: '21',
      anchor: 'signal-forms',
      status: { since: '21', stability: 'experimental', later: { since: '22' } },
    });
  });
});

describe('search index', () => {
  it('has every feature, small API and change', async () => {
    const details = await Promise.all(Object.values(detailLoaders).map((load) => load()));
    const total = details.reduce(
      (sum, { features, smallApis, breakingChanges, deprecations }) =>
        sum + features.length + smallApis.length + breakingChanges.length + deprecations.length,
      0,
    );

    expect(searchIndex).toHaveLength(total);
  });
});
