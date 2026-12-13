import { DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ERAS, findVersion, neighboursOf, versionName } from '../../content/versions';

@Component({
  selector: 'app-version-detail',
  imports: [DatePipe, RouterLink],
  templateUrl: './version-detail.html',
})
export class VersionDetail {
  /** From the route. The route guard only lets known IDs through. */
  readonly id = input.required<string>();

  protected readonly versionName = versionName;
  protected readonly version = computed(() => findVersion(this.id()));
  protected readonly era = computed(() => ERAS.find(({ id }) => id === this.version()?.era));
  protected readonly neighbours = computed(() => neighboursOf(this.id()));
}
