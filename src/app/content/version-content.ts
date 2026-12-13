import { snippetLoaders } from './generated/snippet-index';
import { VersionDetail, VersionId } from './models';
import { Snippet } from './snippet';
import { isVersionId } from './versions';

/** Everything a version page needs beyond its summary. */
export interface VersionContent {
  readonly detail: VersionDetail;
  readonly snippets: Readonly<Record<string, Snippet>>;
}

/** Versions whose full story is written. The rest show only their summary. */
export const detailLoaders: Partial<Record<VersionId, () => Promise<VersionDetail>>> = {
  '1': () => import('./details/v1').then((m) => m.v1),
  '2': () => import('./details/v2').then((m) => m.v2),
  '4': () => import('./details/v4').then((m) => m.v4),
  '5': () => import('./details/v5').then((m) => m.v5),
  '6': () => import('./details/v6').then((m) => m.v6),
  '7': () => import('./details/v7').then((m) => m.v7),
  '8': () => import('./details/v8').then((m) => m.v8),
  '17': () => import('./details/v17').then((m) => m.v17),
  '22': () => import('./details/v22').then((m) => m.v22),
};

export async function loadVersionContent(id: string): Promise<VersionContent | null> {
  const loadDetail = isVersionId(id) ? detailLoaders[id] : undefined;
  if (!loadDetail) {
    return null;
  }
  const [detail, snippets] = await Promise.all([loadDetail(), snippetLoaders[`v${id}`]()]);
  return { detail, snippets };
}
