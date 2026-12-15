import { Combobox, ComboboxPopup, ComboboxWidget } from '@angular/aria/combobox';
import { Listbox, Option } from '@angular/aria/listbox';
import {
  afterRenderEffect,
  Component,
  computed,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

export interface SelectOption<T extends string> {
  readonly value: T;
  readonly label: string;
}

let nextId = 0;

/**
 * A list of options in the style of the site, built from the select pattern of Angular Aria: a
 * combobox that opens a listbox. Focus stays on the field while the list is open, and the arrow
 * keys, Home, End, typing, Enter and Escape work as in a native select.
 *
 * Works with `[formField]` of Signal Forms, or with `[value]` and `(valueChange)`.
 */
@Component({
  selector: 'app-select',
  imports: [Combobox, ComboboxPopup, ComboboxWidget, Listbox, Option],
  template: `
    <!-- A click on the label opens nothing, but moves focus to the field, as with a native label. -->
    <span
      class="mb-1.5 block text-[15px]/5 font-semibold"
      [id]="labelId"
      (click)="combobox.element.focus()"
      >{{ label() }}</span
    >
    <div class="relative">
      <div
        ngCombobox
        #combobox="ngCombobox"
        class="field-select flex cursor-pointer items-center select-none"
        [attr.aria-labelledby]="labelId"
        [(expanded)]="expanded"
      >
        <span class="truncate">{{ selectedLabel() }}</span>
      </div>
      <svg
        class="pointer-events-none absolute top-3.5 right-3 icon text-muted motion-safe:transition-transform"
        [class.rotate-180]="expanded()"
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path d="m5 8 5 5 5-5" />
      </svg>

      <ng-template ngComboboxPopup [combobox]="combobox">
        <div
          ngListbox
          ngComboboxWidget
          #listbox="ngListbox"
          class="absolute inset-x-0 top-full z-20 mt-1 max-h-80 overflow-y-auto rounded-md border border-line bg-ground p-1.5 shadow-popover"
          focusMode="activedescendant"
          selectionMode="explicit"
          [tabindex]="-1"
          [attr.aria-labelledby]="labelId"
          [value]="selected()"
          [activeDescendant]="listbox.activeDescendant()"
          (valueChange)="choose($event)"
          (click)="close()"
          (keydown.enter)="close()"
          (keydown.space)="close()"
        >
          @for (option of options(); track option.value) {
            <div
              ngOption
              class="group flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-sm px-3 py-2.5 hover:bg-panel data-[active=true]:bg-panel aria-selected:font-semibold forced-colors:data-[active=true]:outline-2 forced-colors:data-[active=true]:-outline-offset-2"
              [value]="option.value"
              [label]="option.label"
            >
              {{ option.label }}
              <svg
                class="invisible icon text-muted group-aria-selected:visible"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="m4.5 10.5 3.5 3.5 7.5-8" />
              </svg>
            </div>
          }
        </div>
      </ng-template>
    </div>
  `,
  host: { class: 'block min-w-0' },
})
export class Select<T extends string> implements FormValueControl<T> {
  readonly value = model.required<T>();
  /** Shown above the field, and the name that screen readers give it. */
  readonly label = input.required<string>();
  readonly options = input.required<readonly SelectOption<T>[]>();

  protected readonly expanded = signal(false);
  protected readonly labelId = `select-label-${nextId++}`;
  protected readonly selected = computed(() => [this.value()]);
  protected readonly selectedLabel = computed(
    () => this.options().find(({ value }) => value === this.value())?.label ?? '',
  );

  private readonly listbox = viewChild(Listbox);

  constructor() {
    // Keeps the option under the arrow keys in view in a long list.
    afterRenderEffect(() => this.listbox()?.scrollActiveItemIntoView());
  }

  protected choose([value]: T[]): void {
    if (value !== undefined) {
      this.value.set(value);
    }
  }

  protected close(): void {
    this.expanded.set(false);
  }
}
