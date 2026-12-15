import { firstSentences } from './highlights';

describe('firstSentences', () => {
  it('keeps the first sentences', () => {
    expect(firstSentences('One. Two! Three? Four.', 2)).toBe('One. Two!');
    expect(firstSentences('One. Two? Three.', 3)).toBe('One. Two? Three.');
  });

  it('keeps a short text whole', () => {
    expect(firstSentences('Only one sentence.', 2)).toBe('Only one sentence.');
    expect(firstSentences('No full stop', 2)).toBe('No full stop');
  });

  it('never ends a sentence inside code', () => {
    expect(firstSentences('Call `a. b()` here. Then this. Not this.', 2)).toBe(
      'Call `a. b()` here. Then this.',
    );
  });

  it('needs a space after the full stop, so numbers stay whole', () => {
    expect(firstSentences('Stable in 20.2 at last. It works. More.', 2)).toBe(
      'Stable in 20.2 at last. It works.',
    );
  });
});
