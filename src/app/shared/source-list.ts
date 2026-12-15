import { Component, input } from '@angular/core';
import { Source } from '../content/models';

@Component({
  selector: 'app-source-list',
  template: `
    <!-- Each link is at least 24px tall, so a finger can hit it on a phone (WCAG 2.5.8). -->
    <ul class="flex flex-wrap gap-x-6 gap-y-1">
      @for (source of sources(); track source.url) {
        <li>
          <a class="inline-block min-h-6 py-0.5 underline" [href]="source.url">{{
            source.title
          }}</a>
        </li>
      }
    </ul>
  `,
})
export class SourceList {
  readonly sources = input.required<readonly Source[]>();
}
