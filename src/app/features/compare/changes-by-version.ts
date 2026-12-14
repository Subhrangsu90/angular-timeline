import { Component, input } from '@angular/core';
import { Change, VersionId } from '../../content/models';
import { findVersion, versionName } from '../../content/versions';
import { ChangeList } from '../../shared/change-list';

export interface VersionChanges {
  readonly version: VersionId;
  readonly changes: readonly Change[];
}

/** Breaking changes or deprecations of several versions, in the order in which you meet them. */
@Component({
  selector: 'app-changes-by-version',
  imports: [ChangeList],
  template: `
    @for (group of groups(); track group.version) {
      <div
        class="border-l-8 border-era pb-8 pl-5 sm:pl-8"
        [attr.data-era]="findVersion(group.version)?.era"
      >
        <h3 class="text-xl font-bold text-era">{{ versionName(group.version) }}</h3>
        <app-change-list class="mt-4 block" [changes]="group.changes" [level]="4" />
      </div>
    }
  `,
})
export class ChangesByVersion {
  readonly groups = input.required<readonly VersionChanges[]>();

  protected readonly findVersion = findVersion;
  protected readonly versionName = versionName;
}
