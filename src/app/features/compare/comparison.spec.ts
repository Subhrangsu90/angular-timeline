import { loadDetails } from '../../content/version-content';
import { groupFeatures, readRange, startFrom, versionsIn } from './comparison';

describe('readRange', () => {
  it.each([
    ['both versions', '14', '17', '14', '17'],
    ['nothing: the latest update', undefined, undefined, '21', '22'],
    ['only a start: up to the latest version', '14', undefined, '14', '22'],
    ['only an end: the update to that version', undefined, '17', '16', '17'],
    ['the wrong way round', '17', '14', '14', '17'],
    ['the same version twice', '17', '17', '17', '18'],
    ['the latest version twice', '22', '22', '21', '22'],
    ['the first version as the end', undefined, '1', '1', '2'],
    ['a version that was never released', '3', '5', '4', '5'],
    ['nonsense', 'x', ['1', '2'], '21', '22'],
  ])('accepts %s', (_case, from, to, start, end) => {
    expect(readRange(from, to)).toEqual({ from: start, to: end });
  });
});

describe('startFrom', () => {
  it('keeps the end while it is later than the start', () => {
    expect(startFrom({ from: '14', to: '17' }, '16')).toEqual({ from: '16', to: '17' });
  });

  it('goes up to the latest version when the end is too early', () => {
    expect(startFrom({ from: '14', to: '17' }, '17')).toEqual({ from: '17', to: '22' });
    expect(startFrom({ from: '14', to: '17' }, '21')).toEqual({ from: '21', to: '22' });
  });
});

describe('versionsIn', () => {
  it('has the end but not the start, and skips the missing version 3', () => {
    expect(versionsIn({ from: '14', to: '17' })).toEqual(['15', '16', '17']);
    expect(versionsIn({ from: '2', to: '4' })).toEqual(['4']);
  });
});

describe('groupFeatures', () => {
  it('puts every feature into its category, oldest first', async () => {
    const details = await loadDetails(['16', '17']);
    const groups = groupFeatures(details);
    const total = details.reduce((sum, { features }) => sum + features.length, 0);

    expect(groups.reduce((sum, { features }) => sum + features.length, 0)).toBe(total);
    for (const { id, features } of groups) {
      expect(features.length).toBeGreaterThan(0);
      expect(features.every(({ feature }) => feature.category === id)).toBe(true);
      const versions = features.map(({ version }) => Number(version));
      expect(versions).toEqual([...versions].sort((a, b) => a - b));
    }
  });
});
