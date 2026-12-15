import { Source, VersionDetail } from '../models';

const changelog: Source = {
  title: 'Angular changelog',
  url: 'https://github.com/angular/angular/blob/main/CHANGELOG.md',
  kind: 'changelog',
};
const cliChangelog: Source = {
  title: 'Angular CLI changelog',
  url: 'https://github.com/angular/angular-cli/blob/main/CHANGELOG.md',
  kind: 'changelog',
};
const release: Source = {
  title: 'Angular v22 release page',
  url: 'https://angular.dev/events/v22',
  kind: 'docs',
};

export const v22: VersionDetail = {
  id: '22',
  background: [
    'Signals had spread through Angular since version 16, but two important parts were not finished. Signal Forms were experimental, and so were the APIs that load data into signals.',
    'Several performance options were also off by default. You added `OnPush` to each component, and turned on Fetch and incremental hydration by hand.',
    'Angular 22 finishes those APIs and turns those options on by default.',
  ],
  highlights: ['signal-forms', 'on-push', 'async-signals'],
  features: [
    {
      id: 'signal-forms',
      title: 'Signal Forms are stable',
      since: '22',
      stability: 'stable',
      category: 'forms',
      what: 'You keep the form’s data in a signal and pass it to `form()`. Field names and types come from that data, and all validation rules sit together in one function.',
      why: 'Reactive forms keep a second copy of your data inside controls and report changes through observables. With Signal Forms, your own signal is the single source of truth.',
      before: 'v22/signal-forms.before',
      after: 'v22/signal-forms.after',
      sources: [
        {
          title: 'Angular guide: Comparing form approaches',
          url: 'https://angular.dev/guide/forms/signals/comparison',
          kind: 'docs',
        },
        release,
        changelog,
      ],
    },
    {
      id: 'on-push',
      title: 'OnPush is the default',
      since: '22',
      stability: 'stable',
      category: 'reactivity',
      what: 'A component that doesn’t choose a strategy now uses `OnPush`. Angular checks it when an input changes, an event fires in it or a signal in its template changes. The old behaviour is now called `Eager`.',
      why: '`OnPush` lets Angular skip parts of the page that can’t have changed. Signals already tell Angular when something did change, so the faster choice can be the normal one.',
      before: 'v22/on-push.before',
      after: 'v22/on-push.after',
      sources: [
        {
          title: 'Angular guide: Skipping component subtrees',
          url: 'https://angular.dev/best-practices/skipping-subtrees',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'async-signals',
      title: 'Signals that load data are stable',
      since: '22',
      stability: 'stable',
      category: 'http',
      what: '`resource()`, `rxResource()` and `httpResource()` load data whenever the signals they read change. The result, the loading state and any error are all signals.',
      why: 'Signals are synchronous, but most data isn’t. Before, you converted a signal to an observable and back, then tracked loading and errors yourself.',
      before: 'v22/async-signals.before',
      after: 'v22/async-signals.after',
      sources: [
        {
          title: 'Angular guide: Async reactivity with resources',
          url: 'https://angular.dev/guide/signals/resource',
          kind: 'docs',
        },
        {
          title: 'Angular guide: httpResource',
          url: 'https://angular.dev/guide/http/http-resource',
          kind: 'docs',
        },
        release,
      ],
    },
    {
      id: 'service',
      title: 'The @Service decorator',
      since: '22',
      stability: 'stable',
      category: 'di',
      what: '`@Service()` marks a class as a single shared instance for the whole app. It only works with `inject()`, not with constructor parameters.',
      why: 'It is a short form of `@Injectable({ providedIn: "root" })`, the most common way to write a service. Keep `@Injectable` if you need constructor injection.',
      before: 'v22/service.before',
      after: 'v22/service.after',
      sources: [
        {
          title: 'Angular guide: Creating and using services',
          url: 'https://angular.dev/guide/di/creating-and-using-services',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'inject-async',
      title: 'Services that load on demand',
      since: '22',
      stability: 'stable',
      category: 'di',
      what: '`injectAsync()` returns a function that downloads a service the first time you call it. You can also start the download early, for example when the browser is idle.',
      why: 'Some services pull in a large library that few visitors need. Keeping them out of the first download used to mean combining a dynamic import with the injector yourself.',
      before: 'v22/inject-async.before',
      after: 'v22/inject-async.after',
      sources: [
        {
          title: 'Angular guide: Lazy loading services',
          url: 'https://angular.dev/guide/di/lazy-loading-services',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'defaults',
      title: 'Fetch and incremental hydration by default',
      since: '22',
      stability: 'stable',
      category: 'rendering',
      what: '`HttpClient` uses the browser’s Fetch API, and `provideClientHydration()` includes incremental hydration. The functions that used to turn them on are deprecated.',
      why: 'Incremental hydration lets parts of a server-rendered page stay inactive until they are needed, so less JavaScript runs at the start. This and Fetch used to need an extra call in the setup of every app.',
      before: 'v22/defaults.before',
      after: 'v22/defaults.after',
      sources: [
        {
          title: 'Angular guide: Incremental hydration',
          url: 'https://angular.dev/guide/incremental-hydration',
          kind: 'docs',
        },
        {
          title: 'Angular guide: Making HTTP requests',
          url: 'https://angular.dev/guide/http/making-requests',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'debounced',
      title: 'Debounced signals',
      since: '22',
      stability: 'experimental',
      category: 'reactivity',
      what: '`debounced()` follows a signal, but waits until its value stops changing. It returns a resource, so you can also see whether a new value is on its way.',
      why: 'A search box should not send a request for every key. Before, you had to turn the signal into an observable, delay it with RxJS and turn it back.',
      before: 'v22/debounced.before',
      after: 'v22/debounced.after',
      sources: [
        {
          title: 'Angular guide: Debouncing signals',
          url: 'https://angular.dev/guide/signals/debounced',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'webmcp',
      title: 'Tools for AI agents with WebMCP',
      since: '22',
      stability: 'experimental',
      category: 'tooling',
      what: '`provideExperimentalWebMcpTools()` lists actions that an AI agent in the browser may use. With `provideExperimentalWebMcpForms()`, a signal form can become such a tool too.',
      why: 'Without tools, an agent has to read the page and click through it. WebMCP is a proposed web standard that gives it a direct way. The proposal still changes often, and so does this API.',
      after: 'v22/webmcp.after',
      sources: [
        { title: 'Angular guide: WebMCP', url: 'https://angular.dev/ai/webmcp', kind: 'docs' },
        changelog,
      ],
    },
    {
      id: 'boundary',
      title: 'Error boundaries in templates',
      since: '22.2',
      stability: 'preview',
      category: 'templates',
      what: 'Wrap part of a template in `@boundary`. If a component inside it fails, Angular shows the `@error` block instead, and `$reset()` tries again.',
      why: 'One broken component could take down the whole app. A boundary limits the damage to one part of the page.',
      before: 'v22/boundary.before',
      after: 'v22/boundary.after',
      sources: [
        {
          title: 'Angular guide: Error boundaries',
          url: 'https://angular.dev/guide/templates/error-boundaries',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'router-resources',
      title: 'Route data as resources',
      since: '22.2',
      stability: 'preview',
      category: 'routing',
      what: 'A route can list `resources` that load its data. The router waits for them, unless you wrap one in `nonBlocking()` to show the page first.',
      why: 'Resolvers load data for one route at a time, and only run again when you navigate. Resources load together, and can be reloaded without leaving the page.',
      before: 'v22/router-resources.before',
      after: 'v22/router-resources.after',
      sources: [
        {
          title: 'Angular guide: Data fetching with resources',
          url: 'https://angular.dev/guide/routing/data-fetching-with-resources',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'route-errors',
      title: 'Error pages for routes',
      since: '22.3',
      stability: 'preview',
      category: 'routing',
      what: 'With `withErrorBoundaries()`, a route can have an `errorComponent`. The router shows it in place of the page that failed.',
      why: 'It does for routes what `@boundary` does for templates: menus and other parts of the app keep working when one page fails.',
      before: 'v22/route-errors.before',
      after: 'v22/route-errors.after',
      sources: [
        {
          title: 'Angular guide: Error boundaries in routing',
          url: 'https://angular.dev/guide/routing/error-boundaries',
          kind: 'docs',
        },
        changelog,
      ],
    },
  ],
  smallApis: [
    {
      title: '`focusReset`',
      detail:
        'Keeps keyboard focus where it is after a navigation. It only works with the experimental Navigation API support from 21.1.',
      since: '22.3',
      stability: 'experimental',
    },
  ],
  breakingChanges: [
    {
      title: 'Components without a strategy become `OnPush`',
      detail: 'A component that changes plain properties outside an event may stop updating.',
      replacement:
        'Use signals, or set `ChangeDetectionStrategy.Eager`. The update command adds `Eager` for you.',
    },
    {
      title: 'Node.js 20 and TypeScript 5.9 are not supported',
      detail: 'You need TypeScript 6, and at least Node.js 22.22 or 24.13.1.',
    },
    {
      title: 'Upload progress needs XHR',
      detail: 'The Fetch API can’t report how much of an upload is done.',
      replacement: 'Use `provideHttpClient(withXhr())`.',
    },
    {
      title: 'Child routes inherit all parent parameters',
      detail: '`paramsInheritanceStrategy` now defaults to `always`.',
      replacement: 'Set it to `emptyOnly` to keep the old behaviour.',
    },
    {
      title: '`ComponentFactoryResolver` and `ComponentFactory` are removed',
      detail: 'Creating a component no longer needs a factory.',
      replacement: 'Pass the component class to `createComponent()`.',
    },
  ],
  deprecations: [
    {
      title: '`withFetch()` and `withIncrementalHydration()`',
      detail: 'Both features are on by default.',
      replacement: 'Remove the calls.',
    },
    {
      title: '`reportProgress` in HTTP requests',
      detail: 'One option covered both directions.',
      replacement: 'Use `reportUploadProgress` or `reportDownloadProgress`.',
    },
    {
      title: 'The Webpack builders',
      detail: 'This covers the builders in `@angular-devkit/build-angular`.',
      replacement: 'Use the builders in `@angular/build`.',
    },
  ],
  upgrade: {
    summary:
      'Update from Angular 21. The update adds `Eager` to components that had no strategy, so they keep working and you can move them to `OnPush` at your own pace.',
    command: 'ng update @angular/core@22 @angular/cli@22',
    guide: {
      title: 'Official update guide, 21 to 22',
      url: 'https://angular.dev/update-guide?v=21.0-22.0',
      kind: 'docs',
    },
  },
  sources: [changelog, cliChangelog, release],
};
