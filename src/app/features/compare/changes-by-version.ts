import { Component, input } from '@angular/core';
import { Change, VersionId } from '../../content/models';
import { versionName } from '../../content/versions';
import { ChangeList } from '../../shared/change-list';
import { Step } from '../../shared/step';

export interface VersionChanges {
  readonly version: VersionId;
  readonly changes: readonly Change[];
}

/** Breaking changes or deprecations of several versions, in the order in which you meet them. */
@Component({
  selector: 'app-changes-by-version',
  imports: [ChangeList, Step],
  template: `
    <ol>
      @for (group of groups(); track group.version) {
        <li app-step [version]="group.version">
          <!-- The step shows the number only to the eye. -->
          <h3 class="sr-only">{{ versionName(group.version) }}</h3>
          <app-change-list nested [changes]="group.changes" [level]="4" />
        </li>
      }
    </ol>
  `,
  host: { class: 'block' },
})
export class ChangesByVersion {
  readonly groups = input.required<readonly VersionChanges[]>();

  protected readonly versionName = versionName;
}
