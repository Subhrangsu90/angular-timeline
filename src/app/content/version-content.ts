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
  '2': () => import('./details/v2').then((m) => m.v2),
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
