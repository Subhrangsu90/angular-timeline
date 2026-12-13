import { Component, input } from '@angular/core';
import { Source } from '../content/models';

@Component({
  selector: 'app-source-list',
  template: `
    <ul class="flex flex-wrap gap-x-6 gap-y-1">
      @for (source of sources(); track source.url) {
        <li>
          <a class="underline" [href]="source.url">{{ source.title }}</a>
        </li>
      }
    </ul>
  `,
})
export class SourceList {
  readonly sources = input.required<readonly Source[]>();
}
