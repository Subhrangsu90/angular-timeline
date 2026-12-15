import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EvolutionStepContent } from '../../content/models';
import { versionName } from '../../content/versions';
import { CodeViewer } from '../../shared/code-viewer';
import { FeatureStatus } from '../../shared/feature-status';
import { Prose } from '../../shared/prose';

/** What changed in one step of a topic, and how the code looked then. Sits inside a `Step`. */
@Component({
  selector: 'app-evolution-step',
  imports: [CodeViewer, FeatureStatus, Prose, RouterLink],
  template: `
    <!-- The step shows the version as a number that screen readers skip, so the heading names it. -->
    <h2 class="type-subheading" tabindex="-1" [id]="anchor()">
      <span class="sr-only">{{ versionName() }}: </span>{{ step().title }}
    </h2>
    @if (step().status; as status) {
      <p class="mt-2.5"><app-feature-status [status]="status" /></p>
    }
    <p class="mt-2.5 max-w-[68ch]"><app-prose [text]="step().text" /></p>
    @if (step().snippet; as snippet) {
      <app-code-viewer
        class="mt-4 block max-w-3xl"
        caption="Example"
        [snippet]="snippet"
        [label]="'Example: ' + step().title"
      />
    }
    <p class="mt-4">
      <a class="underline" [routerLink]="['/version', step().version]" [fragment]="step().anchor"
        >Full story and sources in {{ versionName()
        }}<span class="sr-only">: {{ step().title }}</span></a
      >
    </p>
  `,
  host: { class: 'block' },
})
export class EvolutionStep {
  readonly step = input.required<EvolutionStepContent>();
  /** The ID of the heading, so a link can jump to this step. */
  readonly anchor = input.required<string>();

  protected readonly versionName = computed(() => versionName(this.step().version));
}
