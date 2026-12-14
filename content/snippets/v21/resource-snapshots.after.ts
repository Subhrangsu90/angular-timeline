import {
  linkedSignal,
  Resource,
  resourceFromSnapshots,
  ResourceSnapshot,
} from '@angular/core';

/** Shows the old value until the new one is there. */
export function keepOldValue<T>(source: Resource<T>) {
  type Snapshot = ResourceSnapshot<T>;

  const snapshots = linkedSignal<Snapshot, Snapshot>({
    source: source.snapshot,
    computation: (now, before) => {
      const old = before?.value;
      const loading = now.status === 'loading';
      return loading && old && old.status !== 'error'
        ? { status: 'loading', value: old.value }
        : now;
    },
  });
  return resourceFromSnapshots(snapshots);
}
