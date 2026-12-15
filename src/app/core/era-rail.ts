import {
  afterRenderEffect,
  booleanAttribute,
  Component,
  computed,
  ElementRef,
  input,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { VersionId } from '../content/models';
import { ERAS, VERSIONS, versionName } from '../content/versions';

/** Two versions, the older one first. The rail fills every version after `from`, up to `to`. */
export interface RailRange {
  readonly from: VersionId;
  readonly to: VersionId;
}

type RangeState = 'from' | 'in' | 'out';

/** Each era with its versions and the years it spans, such as “2016 to 2019”. */
const RAIL_ERAS = ERAS.map((era) => {
  const versions = VERSIONS.filter((version) => version.era === era.id);
  const first = versions[0].released.slice(0, 4);
  const last = versions[versions.length - 1].released.slice(0, 4);
  return { ...era, versions, years: first === last ? first : `${first} to ${last}` };
});

const positionOf = (id: VersionId) => VERSIONS.findIndex((version) => version.id === id);

/**
 * One unbroken strip with every version, coloured by era. It is the signature of the site and its
 * second navigation.
 *
 * - With `current`, that version is cut out of the strip.
 * - With `range`, it shows a comparison, and a click on a version sets “To”.
 * - `tall` opens the home page, with the name and years of each era.
 */
@Component({
  selector: 'app-era-rail',
  imports: [RouterLink],
  host: { class: 'block' },
  template: `
    <nav
      #rail
      class="rail"
      [class.rail--range]="range()"
      [class.rail--tall]="tall()"
      [attr.aria-label]="label()"
    >
      @for (era of eras(); track era.id) {
        <div class="era" [attr.data-era]="era.id" [style.--n]="era.versions.length">
          @if (tall()) {
            <!-- &ngsp; keeps the space, so screen readers say “Rewrite 2016”, not “Rewrite2016”. -->
            <p class="name">
              <b>{{ era.name }}</b>&ngsp;<span>{{ era.years }}</span>
            </p>
          }
          <div class="numbers">
            @for (version of era.versions; track version.id) {
              @if (range(); as range) {
                <a
                  routerLink="/compare"
                  [queryParams]="{ from: range.from, to: version.id }"
                  [attr.aria-label]="version.name"
                  [class.is-from]="version.state === 'from'"
                  [class.is-in]="version.state === 'in'"
                  >{{ version.id }}</a
                >
              } @else {
                <a
                  [routerLink]="['/version', version.id]"
                  [attr.aria-label]="version.name"
                  [attr.aria-current]="version.current ? 'page' : null"
                  >{{ version.id }}</a
                >
              }
            }
          </div>
        </div>
      }
    </nav>
  `,
  styles: `
    /* Time is one unbroken strip: no rounded corners and no gaps between eras. */
    .rail {
      position: relative;
      display: flex;
      overflow-x: auto;
      scrollbar-width: none;
    }

    .rail::-webkit-scrollbar {
      display: none;
    }

    /* --n is the number of versions in the era, so every version has the same width. */
    .era {
      display: flex;
      flex: var(--n) 1 0;
      background: var(--era-fill);
    }

    .numbers {
      display: contents;
    }

    a {
      display: grid;
      flex: 1 0 44px;
      min-width: 44px;
      min-height: 48px;
      place-items: center;
      color: var(--color-on-fill);
      font: 800 16px/1 var(--font-sans);
      font-stretch: 125%;
      font-variant-numeric: tabular-nums;
      text-decoration: none;
    }

    a:hover {
      text-decoration: underline;
      text-decoration-thickness: 3px;
      text-underline-offset: 6px;
    }

    /* Inside the cell, because the strip clips anything that sticks out. */
    a:focus-visible {
      outline-color: var(--color-on-fill);
      outline-offset: -5px;
    }

    a[aria-current] {
      background: var(--color-ground);
      color: var(--era);
      font-weight: 900;
    }

    /* Cells that are not on a fill take the normal focus colour. */
    a[aria-current]:focus-visible,
    .rail--range a:not(.is-in):focus-visible {
      outline-color: var(--color-focus);
    }

    .rail--range .era {
      background: none;
    }

    .rail--range a {
      background: var(--color-panel);
      color: var(--color-muted);
    }

    .rail--range a.is-in {
      background: var(--era-fill);
      color: var(--color-on-fill);
    }

    .rail--range a.is-from {
      background: var(--color-ground);
      color: var(--color-ink);
      box-shadow: inset 0 0 0 2px var(--color-line-strong);
    }

    /* The tall rail opens the home page. */
    .rail--tall .era {
      flex-direction: column;
      justify-content: space-between;
      /* Room for the longest name of an era with only one or two versions: “Standalone”. */
      min-width: 164px;
      min-height: 216px;
    }

    .name {
      padding: 18px 16px 0;
      color: var(--color-on-fill);
    }

    .name b {
      display: block;
      font: 800 17px/22px var(--font-sans);
      font-stretch: 125%;
    }

    .name span {
      font-size: 14px;
      line-height: 20px;
    }

    .rail--tall .numbers {
      display: flex;
      padding: 0 4px 6px;
    }

    .rail--tall a {
      flex: 1 1 0;
      min-width: 0;
      min-height: 56px;
      padding-left: 12px;
      place-items: center start;
      font-size: 22px;
      font-weight: 900;
    }

    @media (max-width: 1180px) {
      .rail--tall a {
        font-size: 17px;
      }
    }

    /* On a phone the tall rail turns on its side: one line for each era. */
    @media (max-width: 639.98px) {
      .rail--tall {
        display: block;
      }

      .rail--tall .era {
        flex-direction: row;
        align-items: center;
        min-height: 52px;
        padding: 0 8px 0 16px;
      }

      .name {
        flex: 0 0 92px;
        padding: 0;
      }

      .name b {
        font: 700 15px/20px var(--font-sans);
      }

      .name span {
        display: none;
      }

      .rail--tall .numbers {
        flex: 1;
        padding: 0;
      }

      .rail--tall a {
        flex: 0 1 37px;
        min-height: 52px;
        padding: 0;
        place-items: center;
        font-size: 16px;
      }
    }

    /* Forced colours remove the fills, so the current version and the range need an edge. */
    @media (forced-colors: active) {
      a[aria-current],
      a.is-from {
        outline: 2px solid CanvasText;
        outline-offset: -4px;
      }

      a.is-in {
        text-decoration: underline;
      }
    }
  `,
})
export class EraRail {
  /** The version of this page, cut out of the strip. */
  readonly current = input<VersionId>();
  /** A comparison. Each version then links to the comparison that ends there. */
  readonly range = input<RailRange>();
  /** The large rail of the home page, with the names of the eras. */
  readonly tall = input(false, { transform: booleanAttribute });

  private readonly rail = viewChild.required<ElementRef<HTMLElement>>('rail');

  protected readonly label = computed(() => {
    const range = this.range();
    return range
      ? `All versions. Comparing ${versionName(range.from)} with ${versionName(range.to)}`
      : 'All versions';
  });

  protected readonly eras = computed(() => {
    const current = this.current();
    const range = this.range();
    const from = range ? positionOf(range.from) : -1;
    const to = range ? positionOf(range.to) : -1;

    return RAIL_ERAS.map((era) => ({
      ...era,
      versions: era.versions.map((version) => {
        const position = positionOf(version.id);
        let state: RangeState = 'out';
        if (position === from) {
          state = 'from';
        } else if (position > from && position <= to) {
          state = 'in';
        }
        return {
          id: version.id,
          name: versionName(version.id),
          current: version.id === current,
          state,
        };
      }),
    }));
  });

  constructor() {
    // On a narrow screen the strip scrolls, so it starts with the current version in the middle.
    afterRenderEffect(() => {
      this.eras();
      const rail = this.rail().nativeElement;
      if (this.tall() || rail.scrollWidth <= rail.clientWidth) {
        return;
      }
      const target = rail.querySelector<HTMLElement>('[aria-current], .is-in');
      if (target) {
        rail.scrollLeft = target.offsetLeft - rail.clientWidth / 2 + target.clientWidth / 2;
      }
    });
  }
}
