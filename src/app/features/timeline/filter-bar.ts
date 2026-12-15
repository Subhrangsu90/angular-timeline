import { Component, computed, ElementRef, input, model, viewChild } from '@angular/core';
import { debounce, form, FormField } from '@angular/forms/signals';
import { CATEGORIES } from '../../content/categories';
import { emptyFilter, isFiltered, TimelineFilter } from './search';

/** The search field and filters above the timeline. */
@Component({
  selector: 'app-filter-bar',
  imports: [FormField],
  template: `
    <search class="block">
      <!-- In one line on a wide screen. The box of options is narrower below that. -->
      <div
        class="grid items-end gap-x-6 gap-y-4 max-sm:gap-y-3 sm:grid-cols-[minmax(0,1fr)_260px] lg:grid-cols-[minmax(0,1fr)_260px_auto]"
      >
        <label class="min-w-0">
          <span class="mb-1.5 block text-[15px]/5 font-semibold"
            >Search for a feature, code or version</span
          >
          <span class="relative block">
            <svg
              class="pointer-events-none absolute top-3.5 left-3.5 icon text-muted"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <circle cx="9" cy="9" r="5.5" />
              <path d="m13.2 13.2 3.8 3.8" />
            </svg>
            <!-- The placeholder shows the three kinds of search. The label above stays. -->
            <input
              #text
              type="search"
              autocomplete="off"
              placeholder="Try signals, @if or 17"
              class="field pl-11"
              [formField]="form.text"
            />
          </span>
        </label>
        <label class="min-w-0">
          <span class="mb-1.5 block text-[15px]/5 font-semibold">Part of Angular</span>
          <span class="relative block">
            <select class="field-select" [formField]="form.category">
              <option value="">All parts</option>
              @for (category of categories; track category.id) {
                <option [value]="category.id">{{ category.name }}</option>
              }
            </select>
            <svg
              class="pointer-events-none absolute top-3.5 right-3 icon text-muted"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path d="m5 8 5 5 5-5" />
            </svg>
          </span>
        </label>
        <label class="flex min-h-12 cursor-pointer items-center gap-2.5">
          <input type="checkbox" class="m-0 size-5 accent-focus" [formField]="form.unstable" />
          Only experimental and preview
        </label>
      </div>

      <!-- Screen readers hear every change. When nothing is found, the page says so below. -->
      <div
        class="mt-3 flex min-h-11 flex-wrap items-center gap-x-4 gap-y-1 text-sm/5 text-muted"
        [class.sr-only]="nothingFound()"
      >
        <p role="status">{{ status() }}</p>
        @if (isFiltered() && !nothingFound()) {
          <button type="button" class="cursor-pointer text-ink underline" (click)="clear()">
            Clear filters
          </button>
        }
      </div>
    </search>
  `,
})
export class FilterBar {
  readonly filter = model.required<TimelineFilter>();
  /** What the search found. Screen readers announce each change. */
  readonly status = input.required<string>();
  /** The page shows its own message and button then. */
  readonly nothingFound = input(false);

  protected readonly categories = CATEGORIES;
  protected readonly isFiltered = computed(() => isFiltered(this.filter()));

  /** Waits until typing stops, so the results and the announcement don’t change with every key. */
  protected readonly form = form(this.filter, (path) => debounce(path.text, 250));

  private readonly textField = viewChild.required<ElementRef<HTMLInputElement>>('text');

  /** Public, so the message for a search without results can clear it too. */
  clear(): void {
    this.filter.set(emptyFilter);
    // The button is about to disappear, and focus must not disappear with it.
    this.textField().nativeElement.focus();
  }
}
