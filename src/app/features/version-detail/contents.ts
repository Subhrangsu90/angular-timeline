import {
  afterRenderEffect,
  booleanAttribute,
  Component,
  computed,
  DOCUMENT,
  inject,
  input,
  Signal,
  signal,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';

/** One section of a page: the ID of its heading, its title and how many items it has. */
export interface PageSection {
  readonly id: string;
  readonly title: string;
  readonly count?: number;
}

/**
 * The section that is in the top third of the screen. Each ID belongs to a heading, and the
 * section around it is watched. Above the first section, it is the first one. Call it in an
 * injection context.
 */
export function watchCurrentSection(ids: Signal<readonly string[]>): Signal<string | undefined> {
  const document = inject(DOCUMENT);
  const current = signal<string | undefined>(undefined);

  afterRenderEffect((onCleanup) => {
    const order = ids();
    const view = document.defaultView;
    if (!view?.IntersectionObserver) {
      return;
    }
    const idOf = new Map<Element, string>();
    for (const id of order) {
      const section = document.getElementById(id)?.closest('section');
      if (section) {
        idOf.set(section, id);
      }
    }

    const visible = new Set<string>();
    const observer = new view.IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          const id = idOf.get(target)!;
          if (isIntersecting) {
            visible.add(id);
          } else {
            visible.delete(id);
          }
        }
        // When two sections share the band, the lower one has just started, so it is the one read.
        const last = [...order].reverse().find((id) => visible.has(id));
        if (last) {
          current.set(last);
        }
      },
      { rootMargin: '0px 0px -66% 0px' },
    );
    idOf.forEach((_, section) => observer.observe(section));
    onCleanup(() => observer.disconnect());
  });

  // Above the first section, and on the server, the first section is the one about to be read.
  // An ID from the page before is no longer on this one.
  return computed(() => {
    const id = current();
    return id && ids().includes(id) ? id : ids()[0];
  });
}

/**
 * “On this page”: the sections of a page, with how many items each one has. The current section is
 * marked with `aria-current="location"`.
 *
 * Next to the content it is a list. Below 960px, use `bar`: a line at the top that opens the list,
 * and closes it again after a choice.
 */
@Component({
  selector: 'app-contents',
  imports: [NgTemplateOutlet, RouterLink],
  template: `
    @if (bar()) {
      <nav aria-label="On this page">
        <details #menu class="group relative" (keydown.escape)="close(menu, summary)">
          <summary
            #summary
            class="flex min-h-13 summary-plain items-center gap-3 border-b border-line bg-ground px-4 text-[15px]/5 font-semibold"
          >
            <svg class="icon" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 6h12M4 10h12M4 14h8" />
            </svg>
            On this page
            @if (currentTitle(); as title) {
              <span class="truncate font-normal text-muted">{{ title }}</span>
            }
            <svg
              class="icon ml-auto group-open:rotate-180 motion-safe:transition-transform motion-safe:duration-160"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path d="m5 8 5 5 5-5" />
            </svg>
          </summary>
          <ul class="absolute inset-x-0 top-full rounded-b-lg bg-ground p-2 shadow-popover">
            @for (section of sections(); track section.id) {
              <li>
                <ng-container
                  *ngTemplateOutlet="link; context: { $implicit: section, menu: menu }"
                />
              </li>
            }
          </ul>
        </details>
      </nav>
    } @else {
      <nav aria-labelledby="contents-title">
        <p id="contents-title" class="mb-2 pl-3 text-[15px]/5 font-semibold">On this page</p>
        <ul>
          @for (section of sections(); track section.id) {
            <li>
              <ng-container *ngTemplateOutlet="link; context: { $implicit: section }" />
            </li>
          }
        </ul>
      </nav>
    }

    <ng-template #link let-section let-menu="menu">
      <a
        class="flex items-center justify-between gap-3 rounded-md px-3 py-2 text-[15px]/5 text-muted hover:bg-panel hover:text-ink aria-[current]:bg-era-soft aria-[current]:font-bold aria-[current]:text-era motion-safe:transition-colors motion-safe:duration-120"
        [class.min-h-11]="bar()"
        [class.text-base]="bar()"
        [routerLink]="[]"
        [fragment]="section.id"
        [attr.aria-current]="section.id === current() ? 'location' : null"
        (click)="closeMenu(menu)"
      >
        {{ section.title }}
        @if (section.count !== undefined) {
          <span class="tabular-nums"><span class="sr-only">, </span>{{ section.count }}</span>
        }
      </a>
    </ng-template>
  `,
  host: { class: 'block' },
})
export class Contents {
  readonly sections = input.required<readonly PageSection[]>();
  /** The ID of the section on the screen. */
  readonly current = input<string>();
  /** The bar for narrow screens. */
  readonly bar = input(false, { transform: booleanAttribute });

  protected readonly currentTitle = computed(
    () => this.sections().find(({ id }) => id === this.current())?.title,
  );

  /** Escape closes the open list and gives focus back to the line that opened it. */
  protected close(menu: HTMLDetailsElement, summary: HTMLElement): void {
    if (menu.open) {
      menu.open = false;
      summary.focus();
    }
  }

  /** After a choice in the bar, the list closes so the section is not hidden behind it. */
  protected closeMenu(menu?: HTMLDetailsElement): void {
    if (menu) {
      menu.open = false;
    }
  }
}
