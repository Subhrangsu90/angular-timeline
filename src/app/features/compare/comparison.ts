import { CATEGORIES } from '../../content/categories';
import { Feature, VERSION_IDS, VersionDetail, VersionId } from '../../content/models';

/** `from` is always older than `to`. */
export interface VersionRange {
  readonly from: VersionId;
  readonly to: VersionId;
}

export interface VersionFeature {
  readonly version: VersionId;
  readonly feature: Feature;
}

const newest = VERSION_IDS.length - 1;
const positionOf = (id: unknown) => (VERSION_IDS as readonly unknown[]).indexOf(id);

/**
 * Makes a valid range from the address, which anybody can change by hand. Without versions, it is
 * the latest update.
 */
export function readRange(from: unknown, to: unknown): VersionRange {
  let end = positionOf(to);
  let start = positionOf(from);
  if (end < 0) {
    end = newest;
  }
  if (start < 0) {
    start = end - 1;
  }
  if (start > end) {
    [start, end] = [end, start];
  }
  if (start === end) {
    if (end === newest) {
      start--;
    } else {
      end++;
    }
  }
  return { from: VERSION_IDS[Math.max(start, 0)], to: VERSION_IDS[Math.max(end, 1)] };
}

/** Keeps the end if it is still later. Otherwise the range goes up to the latest version. */
export function startFrom({ to }: VersionRange, from: VersionId): VersionRange {
  return { from, to: positionOf(from) < positionOf(to) ? to : VERSION_IDS[newest] };
}

/** Every version you pass, without the one you already have. */
export function versionsIn({ from, to }: VersionRange): readonly VersionId[] {
  return VERSION_IDS.slice(positionOf(from) + 1, positionOf(to) + 1);
}

/** All new features by category, oldest first. Categories without a feature are left out. */
export function groupFeatures(details: readonly VersionDetail[]) {
  const all = details.flatMap(({ id, features }): VersionFeature[] =>
    features.map((feature) => ({ version: id, feature })),
  );
  return CATEGORIES.map((category) => ({
    ...category,
    features: all.filter(({ feature }) => feature.category === category.id),
  })).filter(({ features }) => features.length);
}
