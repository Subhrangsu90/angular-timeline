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
  '9': () => import('./details/v9').then((m) => m.v9),
  '10': () => import('./details/v10').then((m) => m.v10),
  '11': () => import('./details/v11').then((m) => m.v11),
  '12': () => import('./details/v12').then((m) => m.v12),
  '13': () => import('./details/v13').then((m) => m.v13),
  '14': () => import('./details/v14').then((m) => m.v14),
  '15': () => import('./details/v15').then((m) => m.v15),
  '16': () => import('./details/v16').then((m) => m.v16),
  '17': () => import('./details/v17').then((m) => m.v17),
  '18': () => import('./details/v18').then((m) => m.v18),
  '19': () => import('./details/v19').then((m) => m.v19),
  '20': () => import('./details/v20').then((m) => m.v20),
  '21': () => import('./details/v21').then((m) => m.v21),
  '22': () => import('./details/v22').then((m) => m.v22),
};

/** Versions without a full story are left out. */
export async function loadDetails(ids: readonly VersionId[]): Promise<readonly VersionDetail[]> {
  const details = await Promise.all(ids.map((id) => detailLoaders[id]?.()));
  return details.filter((detail) => detail !== undefined);
}

export async function loadVersionContent(id: string): Promise<VersionContent | null> {
  const loadDetail = isVersionId(id) ? detailLoaders[id] : undefined;
  if (!loadDetail) {
    return null;
  }
  const [detail, snippets] = await Promise.all([loadDetail(), snippetLoaders[`v${id}`]()]);
  return { detail, snippets };
}
