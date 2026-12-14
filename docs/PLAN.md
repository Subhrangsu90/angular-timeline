# Angular Timeline: project plan

**Status:** phases 1 to 5 done: every version is written, you can search, filter, compare and follow a feature over time, the checks in section 6 pass, and the site is online at <https://angular-timeline.vercel.app>. Next: a new content file when v23 arrives
**Last updated:** 2026-12-15

## 1. Goal

A website that explains the history of Angular, from AngularJS to the current version. For every major version it answers three questions:

1. **What** was introduced?
2. **Why** was it introduced? What problem did developers have before?
3. **How** does the code look before and after?

**Audience:** developers learning Angular, upgrading an old app, or preparing for interviews.

### Out of scope for the first release

- Running old Angular code in the browser
- User accounts, comments or a backend
- Every minor and patch release. Minor versions appear only when they introduced something important, such as `HttpClient` in 4.3.
- Translations

## 2. Pages

| Route | Page | Contents |
|---|---|---|
| `/?q=&category=&unstable=` | Timeline | All versions grouped by era, with a search, a category filter and a filter for experimental and preview features |
| `/version/:id` | Version detail | The full story of one version, with previous and next links |
| `/features` | Feature list | All topics that have an evolution page |
| `/features/:topic` | Feature evolution | How one topic changed across versions |
| `/compare?from=&to=` | Compare | Everything that changed between two versions |
| `**` | Not found | Link back to the timeline |

### Version page layout

1. **Header:** version, release date, era, one-sentence theme
2. **Before this release:** the situation it was meant to improve, in two or three short paragraphs
3. **What's new:** the main stable features, plus **every** feature that arrived as experimental or in developer preview. Each has what it is, why it was added, code, and a status tag. Unstable features also say what came next: stable since, removed in, or not stable yet. Small unstable APIs get one tagged line each
4. **Breaking changes and deprecations**
5. **How to upgrade:** the `ng update` command and link to the official update guide
6. **Sources:** changelog, official docs, and the announcement where it can be read

### Feature evolution topics

| Topic | Path through the versions |
|---|---|
| Components | NgModules (2) → standalone preview (14) → stable (15) → default (19) |
| Forms | Template-driven and reactive (2) → typed (14) → Signal Forms experimental (21) → stable (22) |
| Templates | `*ngIf` (2) → `else` (4) → `@if` (17) → stable (18) → `*ngIf` deprecated (20) |
| Change detection | Zone.js (2) → zoneless experimental (18) → stable (20.2) → default (21) → OnPush default (22) |
| State | RxJS (2) → signals (16) → core stable (17) → `linkedSignal`, `resource` (19) → toolkit stable (20) → `resource` stable (22) |
| HTTP | `Http` (2) → `HttpClient` (4.3) → functions (15) → `httpResource` (19.2) → no set-up (21) → Fetch by default (22) |
| Services | `providers` array (2) → `providedIn` (6) → `inject()` in components (14) → `@Service` (22) |
| Rendering | Server platform (2) → hydration (16) → `@defer` (17) → incremental hydration (19) → default (22) |
| Compiler | Ahead-of-time option (2) → View Engine (4) → Ivy preview (8) → Ivy default (9) → Ivy libraries (12) → View Engine removed (13) |

## 3. Version content

Release dates for v2 to v22 come from the npm registry. The AngularJS date is 1.0.0 in its changelog. Each feature is marked with how far it has been checked:

- ✔ confirmed in an official changelog or official documentation, including the archived docs of old versions
- ◐ confirmed only through articles or search summaries
- ○ not checked yet

**A version page cannot be published until all its features are ✔ and no unstable feature is missing.** The complete list of unstable features comes from the `@experimental` and `@developerPreview` marks in the published `@angular/*` packages of that version, compared with the version before, plus the CLI changelog. Angular Material is out of scope. The Angular blog blocks automated reading, so it is linked only after a person has checked it.

### Era 1: AngularJS

| Version | Released | Introduced | Why | Code example |
|---|---|---|---|---|
| 1.x | 2012-06-13 | Two-way binding, directives, dependency injection ✔, CSS animations in 1.2 ✔, one-time binding, `ng-model-options` and `ngMessages` in 1.3 ✔, `.component()` in 1.5 ✔. Unstable 1.1 releases: `controller as`, `ng-if`, `track by` and more ✔ | Replace manual jQuery DOM updates | jQuery form → `ng-model` |

### Era 2: Rewrite (v2 to v8)

| Version | Released | Introduced | Why | Code example |
|---|---|---|---|---|
| 2 | 2016-09-15 | Components ✔, NgModules ✔, structural directives ✔, template-driven and reactive forms ✔, dependency injection by type ✔, change detection with zones ✔, ahead-of-time compilation ✔. Experimental: `Http`, animations, `TestBed`, i18n, server platform, web workers ✔ | Scopes were hard to follow, and changes outside AngularJS needed `$apply()` | Controller + `$scope` → `@Component` |
| 3 | Skipped ✔ | Nothing | The router package was already at 3.x, so numbers were aligned at 4 | None |
| 4 | 2017-03-23 | `*ngIf; else` ✔, View Engine ✔, `ParamMap`, typed `InjectionToken`, `compareWith` ✔. Experimental: separate animations package, `renderModuleFactory`, `query` and `stagger` in 4.2, `HttpClient` and interceptors in 4.3 ✔ | Smaller bundles and a better HTTP API | Two `*ngIf`s → `*ngIf; else` |
| 5 | 2017-11-01 | `updateOn: 'blur'` and `'submit'` ✔, build optimizer by default ✔, arrow functions in providers, stricter template check, `Injector.create()`, `ngZone: 'noop'` ✔. Experimental: service worker, `TransferState`, locale data ✔ | Avoid validating on every keystroke, faster builds | `updateOn` on a form control |
| 6 | 2018-05-03 | Tree-shakable `providedIn` ✔, `ng update`, `ng add`, workspaces ✔, RxJS 6 ✔, `keyvalue` and scroll position in 6.1 ✔. Experimental: Angular Elements, the `enableIvy` option ✔ | Easier upgrades and removal of unused services | `providers: []` → `providedIn: 'root'` |
| 7 | 2018-10-18 | CDK virtual scroll ✔, drag and drop ✔, CLI prompts ✔, bundle budgets in new apps ✔, guards return a `UrlTree` in 7.1 ✔, navigation state in 7.2 ✔. Experimental: slots in Elements ✔ | Large lists were slow, common UI was hard to build | Long `*ngFor` → `*cdkVirtualFor` |
| 8 | 2019-05-28 | `import()` for lazy routes, string form deprecated ✔, differential loading ✔, `static` queries ✔, web workers, builders API, `markAllAsTouched()` ✔, `ng deploy` in 8.3 ✔. Preview: Ivy ✔. Experimental: Bazel ✔ | Use standard JavaScript and send less code to modern browsers | String `loadChildren` → `import()` |

### Era 3: Ivy (v9 to v13)

| Version | Released | Introduced | Why | Code example |
|---|---|---|---|---|
| 9 | 2020-02-06 | Ivy by default ✔, no `entryComponents` ✔, `strictTemplates` ✔, ahead-of-time builds in development ✔, one build for all languages ✔, component harnesses, `TestBed.inject()` ✔, `providedIn: 'any'` and `'platform'` ✔, `ng` in the console, `ngZoneEventCoalescing` ✔. Experimental: `--experimentalRollupPass` ✔ | Smaller output, faster builds, clearer errors | `entryComponents` → not needed |
| 10 | 2020-06-24 | Full `--strict` option ✔, shorter browser list ✔, CommonJS warnings ✔, `CanLoad` redirects ✔, `$localize` texts, several translation files, `waitForAsync` and token queries in 10.1 ✔ | Catch problems earlier, drop old browsers | `ng new --strict` config |
| 11 | 2020-11-11 | Font inlining ✔, `ng serve --hmr` without extra code ✔, resolver schematic, `SwUpdate.unrecoverable` ✔, critical CSS and Trusted Types in 11.1 ✔, Tailwind in 11.2 ✔. Preview: Webpack 5, partial compilation and the Ivy language service ✔ | Faster first load and development | `ng serve --hmr` |
| 12 | 2021-05-12 | `??` in templates ✔, production builds by default ✔, strict by default, Webpack 5, `inlineStyleLanguage`, `HttpContext`, `min` and `max`, Ivy libraries ✔, shorter template syntax and test teardown in 12.1, `addValidators()` in 12.2 ✔, View Engine deprecated ✔. Experimental: WebAssembly and builder functions ✔. Preview: `NG_PERSISTENT_BUILD_CACHE` ✔ | Safer defaults, less template code | Ternary null check → `??` |
| 13 | 2021-11-03 | View Engine removed ✔, IE11 support removed ✔, dynamic components without factories ✔, persistent build cache ✔, `FormControlStatus`, `versionUpdates`, disabled links, `canceledNavigationResolution` ✔, template warnings, `initialValueIsDefault` and safe calls in 13.2 ✔, `NgOptimizedImage` in 13.4 ✔ | Remove the cost of legacy support | `ComponentFactoryResolver` → `createComponent(Cmp)` |

### Era 4: Standalone (v14 to v15)

| Version | Released | Introduced | Why | Code example |
|---|---|---|---|---|
| 14 | 2022-06-02 | Typed forms, `FormRecord` and `nonNullable` ✔, `inject()` in components ✔, route titles ✔, `protected` members in templates ✔, `ariaCurrentWhenActive` ✔, errors for unknown elements in tests ✔, `ng completion` ✔, `canMatch`, `setInput()` and five template warnings in 14.1 ✔, functional guards in 14.2 ✔. Preview: standalone components, `bootstrapApplication()`, `loadComponent`, route `providers`, `provideRouter()` and `NgOptimizedImage` in 14.2 ✔. Experimental: esbuild builder ✔ | Form values were `any`, NgModules added boilerplate | `FormGroup` with `any` → typed `FormGroup` |
| 15 | 2022-11-16 | Standalone stable ✔, `provideHttpClient()` and functional interceptors ✔, `hostDirectives` ✔, `NgOptimizedImage` stable ✔, default exports in lazy routes ✔, `DATE_PIPE_DEFAULT_OPTIONS` ✔, `isFormArray()` ✔, import quick fix ✔, smaller new projects ✔, clearer stack traces ✔, MDC-based Material ✔, self-closing tags, `--functional` and `runInInjectionContext()` in 15.1 ✔, standalone migration and `RouterTestingHarness` in 15.2 ✔. Preview: image `fill` ✔. Experimental: esbuild `--watch` ✔ | Simpler structure, reusable behaviour, faster images | `AppModule` → `bootstrapApplication()` |

### Era 5: Signals (v16 to v22)

| Version | Released | Introduced | Why | Code example |
|---|---|---|---|---|
| 16 | 2023-05-03 | Required inputs ✔, `DestroyRef` ✔, route values as inputs ✔, `provideServerRendering()` and `mergeApplicationConfig()` ✔, `runInInjectionContext()` ✔, guard helpers ✔, `provideServiceWorker()` ✔, CSP nonce ✔, `provideZoneChangeDetection()` ✔, standard decorators ✔, input `transform` in 16.1 ✔, `NgComponentOutlet` inputs in 16.2 ✔. Preview: signals, `effect()`, RxJS interop, `takeUntilDestroyed` ✔, hydration with its request cache ✔, esbuild with `ng serve` ✔, `ng new --standalone` ✔, `withFetch()` in 16.1 ✔, `afterRender()` and the `application` builder in 16.2 ✔. Experimental: Jest ✔ | Update only what changed, less subscription cleanup | `BehaviorSubject` → `signal()` + `computed()` |
| 17 | 2023-11-08 | `@if`, `@for`, `@switch` ✔, `@defer` ✔, core signals stable ✔, esbuild for new apps ✔, hydration stable ✔, `input()` in 17.1 ✔, `model()` and signal queries in 17.2 ✔, `output()` in 17.3 ✔, view transitions, async animations and Web Test Runner, not stable ✔ | Clearer templates, built-in lazy loading, faster builds | `*ngFor` + `trackBy` → `@for` + `track` |
| 18 | 2024-05-22 | Control flow and `@defer` stable ✔, updates outside the zone ✔, default content in `ng-content` ✔, form control `events` ✔, `redirectTo` as a function and `RedirectCommand` ✔, `HTTP_TRANSFER_CACHE_ORIGIN_MAP` ✔, `HOST_TAG_NAME` ✔, Material 3 ✔, migration to the new build ✔, `public` folder ✔, `browserUrl`, `routerLink` with `UrlTree`, NG8111 and editor suggestions in 18.1 ✔, `inject()` and lazy route migrations, `defaultQueryParamsHandling` and import loaders in 18.2 ✔. Preview: event replay ✔, i18n hydration ✔, `@let` and render phases in 18.1 ✔. Experimental: zoneless ✔, `ExperimentalPendingTasks` ✔ | Remove Zone.js overhead | `provideExperimentalZonelessChangeDetection()` |
| 19 | 2024-11-19 | Standalone by default and `strictStandalone` ✔, signal inputs, outputs and queries stable ✔, event replay and `@let` stable ✔, `provideAppInitializer()` ✔, `routerOutletData` ✔, `typeof` in templates ✔, unused imports warning ✔, hot reload of styles, and of templates in 19.1 ✔, `mat.theme` and timepicker ✔, `keyvalue: null` ✔, `sizes="auto"` ✔, `debugName` ✔, service worker options ✔, `NgComponentOutlet` instance, `modulepreload` and i18n `subPath` in 19.1 ✔, template literals and self-closing tags migration in 19.2 ✔. Preview: `linkedSignal` ✔, new `effect()` timing ✔, incremental hydration ✔, render modes ✔, `AngularNodeAppEngine` ✔, `REQUEST` ✔, `PendingTasks` ✔, Auto-CSP ✔, Karma with esbuild ✔. Experimental: `resource` ✔, `afterRenderEffect` ✔, `ng new` without Zone.js ✔, `httpResource` and streaming resources in 19.2 ✔ | Less boilerplate, async data in signals | `effect()` that resets state → `linkedSignal()` |
| 20 | 2025-05-28 | `effect`, `linkedSignal`, `toSignal` and `afterRenderEffect` stable ✔, incremental hydration and render modes stable ✔, `afterEveryRender` ✔, bindings and directives in `createComponent()` ✔, new style guide without suffixes ✔, `@angular/build` in new apps ✔, `provideBrowserGlobalErrorListeners()` ✔, `**`, `in`, `void` and tagged templates ✔, type check of host bindings ✔, new template warnings ✔, Chrome performance panel ✔, async `redirectTo` ✔, resolvers read parent data ✔, smooth scrolling ✔, `markAllAsDirty()` ✔, `TestBed.tick()` ✔, `matButton` with `tonal` ✔, `*ngIf`/`*ngFor` deprecated ✔; 20.1: `+=` and `??=` in templates ✔, bindings in `TestBed` ✔, HTTP `timeout` and fetch options ✔, `inject()` in `loadComponent` ✔, `DestroyRef.destroyed` ✔, image `decoding` ✔, Material context menu ✔; 20.2: zoneless stable ✔, `animate.enter`/`animate.leave` ✔, ARIA bindings ✔, `as` in `@else if` ✔, `currentNavigation` ✔, `FormArray.push()` with a list ✔, `ai-config` ✔. Preview: zoneless in 20.0 ✔. Experimental: `resource` with `params` ✔, Vitest ✔, `ng mcp` in 20.1 ✔ | Complete the signals foundation | Zone.js setup → `provideZonelessChangeDetection()` |
| 21 | 2025-11-19 | Zoneless by default ✔, Vitest by default and stable ✔, `HttpClient` without a provider ✔, `IntersectionObserver` options for `@defer` ✔, warning for a useless `@defer` trigger ✔, regular expressions in templates ✔, `SimpleChanges<T>` ✔, `[formArray]` on a form ✔, `referrerPolicy` and `responseType` ✔, clean-up migrations ✔, Tailwind CSS in `ng new` ✔, type check of `host` by default ✔, `ng update` moves templates to `@if` ✔; 21.1: several `@case`s for one block ✔, `...` in templates ✔, `isActive()` ✔, `scroll` per navigation ✔, parts after `**` ✔, `provideStabilityDebugging()` ✔, `transform` for image loaders ✔; 21.2: arrow functions, `instanceof` and `@default never` in templates ✔, trailing slash strategies ✔, `ChangeDetectionStrategy.Eager` ✔, Prettier in new apps ✔. Preview: Angular Aria ✔. Experimental: Signal Forms with own rules, own controls and `compatForm()` ✔, isolated Shadow DOM ✔, Jasmine to Vitest command ✔, Navigation API and clean-up of route services in 21.1 ✔, `[formRoot]`, `SignalFormControl` and resource snapshots in 21.2 ✔ | Modern defaults, accessible UI patterns | Reactive form → `form()` signal form |
| 22 | 2026-06-03 | Signal Forms stable ✔, OnPush by default ✔, `@Service` ✔, `injectAsync` ✔, Fetch by default ✔, incremental hydration by default ✔, `resource` and Angular Aria stable ✔, `@boundary` and route resources in 22.2 ✔, route error pages in 22.3 ✔, experimental `debounced` and WebMCP ✔ | Make the signal-first style the default | `@Injectable({providedIn: 'root'})` → `@Service()` |

v22 is the current major version; the latest release is 22.3.3. Angular now ships one major version every 12 months, and v23 is scheduled for about June 2027. Adding it should only need new content files.

## 4. Technical design

### Stack

Angular 22, Tailwind CSS 4, Angular SSR (only to prerender during the build) and Vitest are already set up. The search uses Signal Forms. All controls are native fields and lists, so Angular Aria is installed but not used. **Shiki** is the only new dependency, used only during the build.

### Data model

```ts
type VersionId = '1' | '2' | '4' | '5' /* … */ | '22';
type Era = 'angularjs' | 'rewrite' | 'ivy' | 'standalone' | 'signals';
type Category =
  | 'components' | 'templates' | 'forms' | 'reactivity' | 'http'
  | 'routing' | 'rendering' | 'di' | 'tooling' | 'testing';
type Stability = 'experimental' | 'preview' | 'stable' | 'deprecated' | 'removed';

/** Small: loaded with the timeline. */
interface VersionSummary {
  id: VersionId;
  released: string; // ISO date
  era: Era;
  theme: string;
  note?: { text: string; source: Source }; // shown after it on the timeline
}

/** Large: lazy-loaded for each version page. */
interface VersionDetail {
  id: VersionId;
  background: readonly string[];
  features: readonly Feature[]; // includes all experimental and preview features
  smallApis: readonly SmallApi[]; // unstable APIs that need only one line
  breakingChanges: readonly Change[];
  deprecations: readonly Change[];
  upgrade: Upgrade; // summary, optional command, link to the guide
  sources: readonly Source[];
}

interface Feature {
  id: string;
  title: string;
  since: string; // the release this change arrived in: '17' or '17.1'
  stability: Stability; // status in that version
  later?: { stability: 'stable' | 'removed'; since: string }; // what became of it
  category: Category;
  what: string;
  why: string;
  before?: SnippetId;
  after: SnippetId;
  sources: readonly Source[]; // at least one official source
}
```

`Change`, `SmallApi`, `Upgrade` and `Source` are small supporting types in `src/app/content/models.ts`. `SnippetId` is generated from the snippet file names, so a wrong ID fails the build. In the text fields, words between backticks are shown as code. Version 3 is shown as a note on the timeline, not as a page.

The steps of the topic pages are in `src/app/content/evolutions.ts`. A step points to a feature, for example `14/standalone`, and takes its status and code from there. A wrong name stops the build.

### Search and compare

1. `scripts/content-index.mjs` reads all version files and writes one short entry for each feature, small API, breaking change and deprecation. The browser loads this index only when somebody searches.
2. Every word of a search must match the title, the version, the code or an uncommon word of the description. A result says which word matched if the title doesn’t show it.
3. The search and the two compared versions are in the address, so they can be shared and the Back button works.

### Code examples

1. Snippets are plain files in `content/snippets/`, outside `src/`, so the Angular compiler ignores old syntax.
2. `npm run snippets` uses Shiki to turn them into token data, and then builds the search index and the topic pages. It runs automatically on `npm install` and before `npm start`, `npm run build` and `npm test`.
3. The code viewer renders tokens as `<span>` elements. This avoids `innerHTML`, whose sanitizer would remove Shiki's inline styles.
4. Token colours are CSS classes, so light and dark themes can both meet contrast requirements.
5. The browser doesn’t hydrate the tokens (`hydrate never`), and it skips the layout of code that isn’t on the screen. Long version pages have thousands of tokens that never change.

### Folder structure

```text
content/snippets/v17/control-flow.before.html
scripts/       highlight.mjs (code), content-index.mjs (search index, topic pages),
               finish-build.mjs (404 page, sitemap, robots.txt)
src/app/
  core/       layout, theme service, page metadata
  content/    models, version index, one detail file per version, topic steps
  features/   timeline, version-detail, feature-evolution, compare
  shared/     code-viewer, before-after, change-list, prose, feature-status, stability-badge, source-list
```

### Rendering

- The timeline, version and feature pages are prerendered. `getPrerenderParams` supplies the list of versions and topics.
- `/compare` is prerendered with only its form. The comparison appears in the browser, because it depends on the query string.
- The build makes only static files; there is no server. Unknown addresses get `404.html` with a real 404 status.
- Each route is lazy-loaded.
- Every page has its own title, description and canonical address, set by `src/app/core/page-metadata.ts`. That file holds the address of the site; the sitemap and `robots.txt` take it from the built pages.
- All pages share one preview image, `public/share.png`. Its numbers stop at 22, so it needs a new version for v23.

### Hosting

The site is on Vercel, which builds and publishes every push to `master`. `vercel.json` sets the build command and the output folder, and lets browsers keep files with a hash in their name for a year. It turns off Vercel’s Angular preset, because that preset answers unknown addresses with the timeline and the status 200.

## 5. Build phases

| Phase | Work | Done when |
|---|---|---|
| **1. Foundation** | Models, routes, layout, light and dark theme, snippet script; remove the starter page | All routes open and the build and tests pass |
| **2. First slice** | Timeline, version page, code viewer, content for **v2, v17 and v22** | The three pages are complete and the format is approved |
| **3. Content** | Remaining versions, one era at a time | Every version has sources and no ○ or ◐ items remain |
| **4. Exploration** | Search, filters, feature evolution, compare | Each tool works by keyboard and has tests |
| **5. Quality** | Accessibility, mobile, page metadata, performance | The checks in section 6 pass |

Phase 2 covers three very different versions on purpose. Changing the format after three pages is cheap; after twenty it is not.

## 6. Quality checks

- No AXE violations, and WCAG AA contrast in both themes
- Everything usable by keyboard, with focus moved to the page heading after navigation
- Before and after code labelled in text, not only by colour
- Works from 320 px wide; only code blocks scroll sideways
- Unit tests for filters, search, compare logic and the code viewer
- A content test that fails if a feature has no official source, a snippet is missing, or an ID is duplicated
- `ng build` prerenders every version page without errors

Results on 2026-12-15:

- AXE finds no violations on any page, in both themes, at 1280 and 320 px. Text at 200% on a 360 px screen, wider text spacing and high-contrast mode also work.
- Lighthouse for phones, with compressed files: 100 for accessibility, best practices and search engines on the five pages tested. Performance is 94 to 96, and 83 on version 20, the longest page. Measured before the speed work, serving files without compression cost 10 to 23 points. Vercel compresses them.

## 7. Risks

| Risk | What we do about it |
|---|---|
| Wrong historical facts | Use the ✔ ◐ ○ marks and require official sources |
| Old code examples contain mistakes, since this project can't compile them | Base them on the archived docs for that version and keep them short |
| Writing the content takes longer than the code | Work era by era; unfinished versions show only a summary |
| Preview and stable features get confused | `stability` is a required field and shown as a badge |

## 8. Decisions needed

| Question | Proposed answer |
|---|---|
| Is the site in English only? | Yes, in simple English |
| Is AngularJS one page or several? | One page, because the focus is modern Angular |
| Where will it be hosted? | On Vercel, as static files: <https://angular-timeline.vercel.app> |

## 9. Sources

- [Angular changelog](https://github.com/angular/angular/blob/main/CHANGELOG.md) and [older entries](https://github.com/angular/angular/blob/main/CHANGELOG_ARCHIVE.md)
- [Angular CLI changelog](https://github.com/angular/angular-cli/blob/main/CHANGELOG.md)
- [Release schedule and support policy](https://angular.dev/reference/releases)
- [Angular update guide](https://angular.dev/update)
- Angular blog: [current](https://blog.angular.dev) and [older posts](https://blog.angular.io)
