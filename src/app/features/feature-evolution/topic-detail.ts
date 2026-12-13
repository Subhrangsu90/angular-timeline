import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { findTopic } from '../../content/topics';

@Component({
  selector: 'app-topic-detail',
  imports: [RouterLink],
  template: `
    @if (details(); as topic) {
      <h1 tabindex="-1" class="text-4xl font-extrabold font-stretch-125%">{{ topic.title }}</h1>
      <p class="mt-5 max-w-prose text-lg text-muted">{{ topic.summary }}</p>
      <p class="mt-10 max-w-prose rounded-2xl bg-panel p-5">
        The step-by-step history of this feature isn’t written yet. You can go back to
        <a class="underline" routerLink="/features">all features</a>.
      </p>
    }
  `,
})
export class TopicDetail {
  /** From the route. The route guard only lets known IDs through. */
  readonly topic = input.required<string>();

  protected readonly details = computed(() => findTopic(this.topic()));
}
