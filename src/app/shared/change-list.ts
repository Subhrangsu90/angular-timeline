import {
  afterNextRender,
  booleanAttribute,
  Component,
  computed,
  ElementRef,
  Injector,
  inject,
  input,
  signal,
  viewChildren,
} from '@angular/core';
import { Change } from '../content/models';
import { count } from './count';
import { Prose } from './prose';

/**
 * Breaking changes or deprecations: what changed on the left, what to do on the right. The right
 * side stays empty when there is nothing to do.
 */
@Component({
  selector: 'app-change-list',
  imports: [Prose],
  template: `
    <ul [class]="nested() ? '' : 'border-b border-line'">
      @for (change of shown(); track change.title; let first = $first) {
        <li
          class="grid gap-x-10 gap-y-2 border-line sm:grid-cols-2"
          [class]="nested() && first ? 'pt-1 pb-5' : 'border-t py-5'"
        >
          <div class="min-w-0">
            <h3
              #heading
              class="text-[17px]/6 font-bold wrap-anywhere"
              tabindex="-1"
              [attr.aria-level]="level()"
            >
              <app-prose [text]="change.title" />
            </h3>
            <p class="mt-1 text-[15px]/6 wrap-anywhere text-muted">
              <app-prose [text]="change.detail" />
            </p>
          </div>
          @if (change.replacement; as replacement) {
            <p class="min-w-0 text-[15px]/6 wrap-anywhere">
              <b class="block font-semibold">What to do</b>
              <app-prose [text]="replacement" />
            </p>
          }
        </li>
      }
    </ul>
    @if (shown().length < changes().length) {
      <p class="mt-6">
        <button type="button" class="button button-secondary" (click)="showAll()">
          Show all {{ count(changes().length, noun()) }}
        </button>
      </p>
    }
  `,
  host: { class: 'block' },
})
export class ChangeList {
  readonly changes = input.required<readonly Change[]>();
  /** The level of the headings, if the list sits below a heading that isn’t an h2. */
  readonly level = input<number>();
  /** How many to show at first. The others wait for a click on a button. */
  readonly limit = input<number | null>(null);
  /** What the changes are, for the button. For example “breaking change”. */
  readonly noun = input('change');
  /** Inside a step, which already has a line above it. */
  readonly nested = input(false, { transform: booleanAttribute });

  private readonly expanded = signal(false);
  protected readonly shown = computed(() => {
    const limit = this.limit();
    // One more is no saving: the button would take its place.
    return this.expanded() || limit === null || this.changes().length <= limit + 1
      ? this.changes()
      : this.changes().slice(0, limit);
  });

  private readonly headings = viewChildren<ElementRef<HTMLElement>>('heading');
  private readonly injector = inject(Injector);
  protected readonly count = count;

  /** Shows the rest in place. Focus moves to the first new one, because the button disappears. */
  protected showAll(): void {
    const first = this.shown().length;
    this.expanded.set(true);
    afterNextRender(() => this.headings()[first]?.nativeElement.focus(), {
      injector: this.injector,
    });
  }
}
