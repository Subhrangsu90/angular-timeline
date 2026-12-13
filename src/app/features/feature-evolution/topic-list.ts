import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TOPICS } from '../../content/topics';

@Component({
  selector: 'app-topic-list',
  imports: [RouterLink],
  template: `
    <h1 tabindex="-1" class="text-4xl font-extrabold font-stretch-125%">Features over time</h1>
    <p class="mt-5 max-w-prose text-lg text-muted">
      Follow one part of Angular from its first version to today.
    </p>

    <ul class="mt-10 grid gap-x-10 gap-y-2 sm:grid-cols-2">
      @for (topic of topics; track topic.id) {
        <li>
          <a
            class="group -mx-4 block rounded-2xl px-4 py-3 hover:bg-panel"
            [routerLink]="['/features', topic.id]"
          >
            <span class="text-xl font-bold group-hover:underline">{{ topic.title }}</span>
            <span class="mt-1 block text-muted">{{ topic.summary }}</span>
          </a>
        </li>
      }
    </ul>
  `,
})
export class TopicList {
  protected readonly topics = TOPICS;
}
