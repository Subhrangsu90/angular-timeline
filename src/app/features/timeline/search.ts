import { CATEGORIES } from '../../content/categories';
import { Category, SearchEntry, VersionId } from '../../content/models';
import { VERSIONS, versionName } from '../../content/versions';

/** What the visitor is looking for. An empty value doesn’t filter. */
export interface TimelineFilter {
  readonly text: string;
  readonly category: Category | '';
  /** Only features that were experimental or a preview. */
  readonly unstable: boolean;
}

export interface SearchResult {
  readonly entry: SearchEntry;
  /** Words from the description that explain the match when the title doesn’t. */
  readonly mentions: readonly string[];
}

/** A query parameter. The router gives a list if the address has it more than once. */
export type QueryValue = string | readonly string[] | undefined;

export const emptyFilter: TimelineFilter = { text: '', category: '', unstable: false };

function isCategory(value: string): value is Category {
  return CATEGORIES.some(({ id }) => id === value);
}

function single(value: QueryValue): string {
  return [value].flat()[0] ?? '';
}

export function readFilter(
  text: QueryValue,
  category: QueryValue,
  unstable: QueryValue,
): TimelineFilter {
  const id = single(category);
  return {
    text: single(text).trim(),
    category: isCategory(id) ? id : '',
    unstable: single(unstable) === 'true',
  };
}

/** The opposite of `readFilter`. The router leaves out parameters that are undefined. */
export function toQueryParams({ text, category, unstable }: TimelineFilter) {
  return {
    q: text.trim() || undefined,
    category: category || undefined,
    unstable: unstable || undefined,
  };
}

export function isSameFilter(a: TimelineFilter, b: TimelineFilter): boolean {
  return a.text.trim() === b.text.trim() && a.category === b.category && a.unstable === b.unstable;
}

export function isFiltered(filter: TimelineFilter): boolean {
  return !isSameFilter(filter, emptyFilter);
}

/** What a search without results says: what was searched for, and the one thing to try next. */
export function describeNothingFound(filter: TimelineFilter): { title: string; hint: string } {
  const text = filter.text.trim();
  const { category, unstable } = filter;
  let hint: string;
  if (!text) {
    hint = 'Try fewer filters.';
  } else if (category && unstable) {
    hint = 'Try a shorter word, or fewer filters.';
  } else if (category) {
    hint = 'Try a shorter word, or search in all parts of Angular.';
  } else if (unstable) {
    hint = 'Try a shorter word, or include stable features.';
  } else {
    hint = 'Try a shorter word, or a different one.';
  }
  return { title: text ? `Nothing found for “${text}”` : 'Nothing found', hint };
}

/** Drops the “v” of “v17” and the ends of “signals” and “loading”, so all forms find the same. */
function toWords(text: string): string[] {
  return text
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) =>
      word.replace(/^v(?=\d)/, '').replace(/(?<=[a-z]{3})(?<!s)s$|(?<=[a-z]{4})ing$/, ''),
    );
}

/**
 * A number must match completely, so “2” doesn’t find Angular 12 or 22. Any other word must match
 * the start of a word or of a part that begins with a capital. So “form” finds `FormGroup` and
 * `typedForm`, but not “platform”.
 */
function contains(text: string, word: string): boolean {
  const lowerText = text.toLowerCase();
  if (/^[\d.]+$/.test(word)) {
    return lowerText.split(/[^a-z0-9.]+/).includes(word);
  }
  for (let at = lowerText.indexOf(word); at >= 0; at = lowerText.indexOf(word, at + 1)) {
    const startsPart = at === 0 || !/[a-z0-9]/i.test(text[at - 1]) || !/[a-z0-9]/.test(text[at]);
    if (startsPart) {
      return true;
    }
  }
  return false;
}

function match(entry: SearchEntry, words: readonly string[]): SearchResult | null {
  const { kind, title, anchor, terms, version, since = '' } = entry;
  // The ID of a feature is often its common name. “Typed forms” is not in that feature’s title.
  const name = kind === 'feature' ? anchor.replaceAll('-', ' ') : '';
  const label = [title.replaceAll('`', ''), name, versionName(version), version, since].join(' ');

  const mentions = new Set<string>();
  for (const word of words) {
    if (!contains(label, word)) {
      const term = terms.find((text) => contains(text, word));
      if (!term) {
        return null;
      }
      mentions.add(term);
    }
  }
  return { entry, mentions: [...mentions] };
}

/**
 * Finds everything that fits the whole filter, by version. A version can have an empty list, if only
 * its theme on the timeline matches.
 */
export function search(
  entries: readonly SearchEntry[],
  { text, category, unstable }: TimelineFilter,
): ReadonlyMap<VersionId, readonly SearchResult[]> {
  const words = toWords(text);
  const results = new Map<VersionId, readonly SearchResult[]>();

  for (const { id, theme } of VERSIONS) {
    const found = entries
      .filter(
        (entry) =>
          entry.version === id &&
          (!category || entry.category === category) &&
          (!unstable || (entry.stability !== undefined && entry.stability !== 'stable')),
      )
      .map((entry) => match(entry, words))
      .filter((result) => result !== null);
    const themeMatches =
      !category &&
      !unstable &&
      words.every((word) => contains(`${versionName(id)} ${id} ${theme}`, word));
    if (found.length || themeMatches) {
      results.set(id, found);
    }
  }
  return results;
}
