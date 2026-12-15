import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EvolutionContent } from '../../content/models';
import { findTopic } from '../../content/topics';
import { findVersion, versionName } from '../../content/versions';
import { EraRail } from '../../core/era-rail';
import { Prose } from '../../shared/prose';
import { EvolutionStep } from './evolution-step';

@Component({
  selector: 'app-topic-detail',
  imports: [EraRail, EvolutionStep, Prose, RouterLink],
  template: `
    <app-era-rail />
    <div class="page-wrap pt-8">
      @if (details(); as topic) {
        <h1 tabindex="-1" class="text-4xl font-extrabold font-stretch-125% sm:text-5xl">
          {{ topic.title }}
        </h1>
        <p class="mt-5 max-w-prose text-lg text-muted">{{ topic.summary }}</p>

        <nav aria-label="Steps" class="mt-8">
          <ol class="space-y-2">
            @for (step of steps(); track step.anchor) {
              <li
                class="grid grid-cols-[2rem_1fr] items-baseline gap-x-3"
                [attr.data-era]="step.era"
              >
                <span class="text-right font-black text-era tabular-nums">
                  <span class="sr-only">{{ step.name }}</span>
                  <span aria-hidden="true">{{ step.version }}</span>
                </span>
                <span>
                  <a class="underline" [routerLink]="[]" [fragment]="step.anchor">{{
                    step.title
                  }}</a>
                </span>
              </li>
            }
          </ol>
        </nav>

        <div class="mt-14">
          @for (step of steps(); track step.anchor) {
            <app-evolution-step [step]="step.content" [anchor]="step.anchor" />
          }
        </div>

        <section class="rounded-lg bg-panel p-5 sm:p-8" aria-labelledby="today">
          <h2 id="today" class="text-2xl font-bold">What to use today</h2>
          <p class="mt-3 max-w-prose"><app-prose [text]="evolution().today" /></p>
        </section>

        <p class="mt-10"><a class="underline" routerLink="/features">All features</a></p>
      }
    </div>
  `,
})
export class TopicDetail {
  /** From the route. The route guard only lets known IDs through. */
  readonly topic = input.required<string>();
  /** From the route resolver. */
  readonly evolution = input.required<EvolutionContent>();

  protected readonly details = computed(() => findTopic(this.topic()));
  protected readonly steps = computed(() =>
    this.evolution().steps.map((content, index) => ({
      content,
      anchor: `step-${index + 1}`,
      title: content.title,
      version: content.version,
      name: versionName(content.version),
      era: findVersion(content.version)?.era,
    })),
  );
}
