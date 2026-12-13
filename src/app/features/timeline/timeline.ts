import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ERAS, VERSIONS, versionName } from '../../content/versions';

@Component({
  selector: 'app-timeline',
  imports: [DatePipe, RouterLink],
  templateUrl: './timeline.html',
})
export class Timeline {
  protected readonly versionName = versionName;

  protected readonly eras = ERAS.map((era) => {
    const versions = VERSIONS.filter((version) => version.era === era.id);
    return { ...era, versions };
  });
}
