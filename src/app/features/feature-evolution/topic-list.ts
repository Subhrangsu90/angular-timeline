import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { evolutionPaths } from '../../content/generated/evolution-index';
import { TOPICS } from '../../content/topics';
import { findVersion } from '../../content/versions';
import { EraRail } from '../../core/era-rail';

@Component({
  selector: 'app-topic-list',
  imports: [EraRail, RouterLink],
  template: `
    <app-era-rail />
    <div class="page-wrap pt-8">
      <h1 tabindex="-1" class="text-4xl font-extrabold font-stretch-125% sm:text-5xl">
        Features over time
      </h1>
      <p class="mt-5 max-w-prose text-lg text-muted">
        Follow one part of Angular from its first version to today.
      </p>

      <ul class="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2">
        @for (topic of topics; track topic.id) {
          <li>
            <a
              class="group -mx-4 block rounded-md px-4 py-3 hover:bg-panel"
              [routerLink]="['/features', topic.id]"
            >
              <span class="text-xl font-bold group-hover:underline">{{ topic.title }}</span>
              <span class="mt-1 block text-muted">{{ topic.summary }}</span>
              <span class="mt-2 flex flex-wrap gap-x-4 text-xl font-black tabular-nums">
                <span class="sr-only">Versions</span>
                @for (version of topic.versions; track version.id) {
                  <span class="text-era" [attr.data-era]="version.era">{{ version.id }}</span>
                }
              </span>
            </a>
          </li>
        }
      </ul>
    </div>
  `,
})
export class TopicList {
  protected readonly topics = TOPICS.map((topic) => ({
    ...topic,
    versions: [...new Set(evolutionPaths[topic.id])].map((id) => ({
      id,
      era: findVersion(id)?.era,
    })),
  }));
}
