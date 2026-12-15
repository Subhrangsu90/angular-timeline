import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EvolutionContent } from '../../content/models';
import { findTopic } from '../../content/topics';
import { EraRail } from '../../core/era-rail';
import { Prose } from '../../shared/prose';
import { Step } from '../../shared/step';
import { VersionPath } from '../../shared/version-path';
import { EvolutionStep } from './evolution-step';

@Component({
  selector: 'app-topic-detail',
  imports: [EraRail, EvolutionStep, Prose, RouterLink, Step, VersionPath],
  template: `
    <app-era-rail />
    <div class="page-wrap pt-14 max-sm:pt-6">
      @if (details(); as topic) {
        <h1 tabindex="-1" class="type-title">{{ topic.title }}</h1>
        <p class="mt-5 max-w-[60ch] text-xl/[30px] text-pretty text-muted max-sm:text-lg/[27px]">
          {{ topic.summary }}
        </p>
        <app-version-path class="mt-8" [versions]="versions()" />

        <!-- First, because most readers want the answer before the history. -->
        <section class="mt-10 rounded-lg bg-panel px-8 py-7 max-sm:p-5" aria-labelledby="today">
          <h2 id="today" class="type-subheading">What to use today</h2>
          <p class="mt-2 max-w-[68ch]"><app-prose [text]="evolution().today" /></p>
        </section>

        <ol class="mt-10">
          @for (step of evolution().steps; track $index) {
            <li app-step [version]="step.version">
              <app-evolution-step [step]="step" [anchor]="'step-' + ($index + 1)" />
            </li>
          }
        </ol>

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
  protected readonly versions = computed(() =>
    this.evolution().steps.map(({ version }) => version),
  );
}
