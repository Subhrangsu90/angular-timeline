import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { evolutionPaths } from '../../content/generated/evolution-index';
import { TOPICS } from '../../content/topics';
import { EraRail } from '../../core/era-rail';
import { VersionPath } from '../../shared/version-path';

@Component({
  selector: 'app-topic-list',
  imports: [EraRail, RouterLink, VersionPath],
  template: `
    <app-era-rail />
    <div class="page-wrap pt-14 max-sm:pt-6">
      <h1 tabindex="-1" class="type-title">Features over time</h1>
      <p class="mt-5 max-w-[60ch] text-xl/[30px] text-pretty text-muted max-sm:text-lg/[27px]">
        Follow one part of Angular from its first version to today. Each square is a version that
        changed it.
      </p>

      <ul class="mt-12 border-b border-line">
        @for (topic of topics; track topic.id) {
          <li>
            <a
              class="group grid grid-cols-[minmax(0,1fr)_20px] items-center gap-x-8 gap-y-3 border-t border-line px-4 py-5 hover:bg-panel max-sm:px-0 max-sm:py-4.5 min-[60rem]:grid-cols-[minmax(0,1fr)_minmax(0,620px)_20px]"
              [routerLink]="['/features', topic.id]"
            >
              <span>
                <span class="block type-subheading">{{ topic.title }}</span>
                &ngsp;
                <span class="mt-0.5 block text-[15px]/[22px] text-muted">{{ topic.summary }}</span>
              </span>
              &ngsp;
              <app-version-path
                class="max-[60rem]:col-span-full max-[60rem]:row-start-2"
                [versions]="topic.versions"
              />
              <svg
                class="icon text-muted max-[60rem]:col-start-2 max-[60rem]:row-start-1"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="m8 5 5 5-5 5" />
              </svg>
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
    versions: evolutionPaths[topic.id],
  }));
}
