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
      <div class="flex flex-wrap items-end gap-x-5 gap-y-4">
        <label class="grow basis-72">
          <span class="mb-1 block font-semibold">Search for a feature, code or version</span>
          <input #text type="search" autocomplete="off" class="field" [formField]="form.text" />
        </label>
        <label class="grow basis-56 sm:grow-0">
          <span class="mb-1 block font-semibold">Part of Angular</span>
          <select class="field" [formField]="form.category">
            <option value="">All parts</option>
            @for (category of categories; track category.id) {
              <option [value]="category.id">{{ category.name }}</option>
            }
          </select>
        </label>
        <label class="flex min-h-11 items-center gap-2">
          <input type="checkbox" class="size-5 accent-focus" [formField]="form.unstable" />
          Only experimental and preview
        </label>
      </div>

      <div class="mt-4 flex min-h-11 flex-wrap items-center gap-x-5 gap-y-2">
        <p role="status">{{ status() }}</p>
        @if (isFiltered()) {
          <button type="button" class="cursor-pointer underline" (click)="clear()">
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

  protected readonly categories = CATEGORIES;
  protected readonly isFiltered = computed(() => isFiltered(this.filter()));

  /** Waits until typing stops, so the results and the announcement don’t change with every key. */
  protected readonly form = form(this.filter, (path) => debounce(path.text, 250));

  private readonly textField = viewChild.required<ElementRef<HTMLInputElement>>('text');

  protected clear(): void {
    this.filter.set(emptyFilter);
    // The button is about to disappear, and focus must not disappear with it.
    this.textField().nativeElement.focus();
  }
}
