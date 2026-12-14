import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EvolutionStepContent } from '../../content/models';
import { findVersion, versionName } from '../../content/versions';
import { CodeViewer } from '../../shared/code-viewer';
import { FeatureStatus } from '../../shared/feature-status';
import { Prose } from '../../shared/prose';

/** One step of a topic: the version, what changed in it, and how the code looked then. */
@Component({
  selector: 'app-evolution-step',
  imports: [CodeViewer, FeatureStatus, Prose, RouterLink],
  template: `
    <h2
      class="pt-6 @min-[14rem]:flex @min-[14rem]:items-baseline @min-[14rem]:gap-x-4"
      tabindex="-1"
      [id]="anchor()"
    >
      <span class="text-5xl leading-none font-black text-era tabular-nums font-stretch-125%">
        <span class="sr-only">{{ versionName() }}: </span>
        <span aria-hidden="true">{{ step().version }}</span>
      </span>
      <span class="block min-w-0 text-2xl font-bold">{{ step().title }}</span>
    </h2>
    @if (step().status; as status) {
      <p class="mt-3"><app-feature-status [status]="status" /></p>
    }
    <p class="mt-4 max-w-prose"><app-prose [text]="step().text" /></p>
    @if (step().snippet; as snippet) {
      <app-code-viewer
        class="mt-5 block max-w-3xl"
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
  host: {
    class: '@container block border-l-8 border-era pb-8 pl-5 sm:pl-8',
    '[attr.data-era]': 'era()',
  },
})
export class EvolutionStep {
  readonly step = input.required<EvolutionStepContent>();
  /** The ID of the heading, so a link can jump to this step. */
  readonly anchor = input.required<string>();

  protected readonly versionName = computed(() => versionName(this.step().version));
  protected readonly era = computed(() => findVersion(this.step().version)?.era);
}
