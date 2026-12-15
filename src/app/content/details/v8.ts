import { Source, VersionDetail } from '../models';

const changelog: Source = {
  title: 'Angular changelog archive, 8.x',
  url: 'https://github.com/angular/angular/blob/main/CHANGELOG_ARCHIVE.md',
  kind: 'changelog',
};
const cliRelease: Source = {
  title: 'Angular CLI 8.0.0 release notes',
  url: 'https://github.com/angular/angular-cli/releases/tag/v8.0.0',
  kind: 'changelog',
};
const deprecations: Source = {
  title: 'Angular 8 guide: Deprecated APIs and features',
  url: 'https://v8.angular.io/guide/deprecations',
  kind: 'docs',
};
const deployment: Source = {
  title: 'Angular 8 guide: Deployment',
  url: 'https://v8.angular.io/guide/deployment',
  kind: 'docs',
};
const queryMigration: Source = {
  title: 'Angular 8 guide: Static query migration',
  url: 'https://v8.angular.io/guide/static-query-migration',
  kind: 'docs',
};

export const v8: VersionDetail = {
  id: '8',
  background: [
    'Angular loaded parts of an app later with its own syntax, a string with a file path and a class name. When it was designed, browsers had no standard for this. By 2019, many of them did.',
    'Every visitor downloaded code written for old browsers. People with a modern browser paid for support that they did not need.',
    'Ivy, the new engine, was almost ready. Version 8 prepared apps for it and let everyone try it.',
  ],
  highlights: ['differential-loading', 'lazy-import', 'ivy-preview'],
  features: [
    {
      id: 'lazy-import',
      title: 'Lazy routes use import()',
      since: '8',
      stability: 'stable',
      category: 'routing',
      what: '`loadChildren` takes a function that calls `import()`, which is part of JavaScript. `ng update` changes your routes for you.',
      why: 'The old string was known only to Angular’s tools. With `import()`, the editor finds the file, and a wrong name is an error in the build.',
      before: 'v8/lazy-import.before',
      after: 'v8/lazy-import.after',
      sources: [deprecations, cliRelease],
    },
    {
      id: 'differential-loading',
      title: 'Smaller files for modern browsers',
      since: '8',
      stability: 'stable',
      category: 'tooling',
      what: 'The production build creates two versions of your app. Modern browsers run the ES2015 files, and old browsers run the ES5 files. The HTML contains both, and the browser picks.',
      why: 'Modern JavaScript is shorter and needs fewer polyfills. The CLI team measured 10 to 30% less JavaScript for modern browsers. Nothing has to change on your server.',
      before: 'v8/differential-loading.before',
      after: 'v8/differential-loading.after',
      sources: [deployment, cliRelease],
    },
    {
      id: 'static-queries',
      title: 'You choose when ViewChild is ready',
      since: '8',
      stability: 'stable',
      category: 'components',
      what: '`@ViewChild` and `@ContentChild` need a `static` flag. With `true`, the result is there in `ngOnInit`. With `false`, it is there in `ngAfterViewInit` and can also find elements inside `*ngIf`.',
      why: 'Angular used to choose for you, based on the template. An extra `*ngIf` could change the moment and break code that had worked. In version 9, `false` became the default.',
      before: 'v8/static-queries.before',
      after: 'v8/static-queries.after',
      sources: [queryMigration, changelog],
    },
    {
      id: 'ivy-preview',
      title: 'Try Ivy in your own app',
      since: '8',
      stability: 'preview',
      later: { stability: 'stable', since: '9' },
      category: 'rendering',
      what: 'The `--enable-ivy` option creates an app with the Ivy preview. In an existing app, set `enableIvy` to `true` in `tsconfig.app.json`.',
      why: 'Ivy replaces the compiler and the code that draws every component. The team wanted people to test it with real apps before it became the default.',
      after: 'v8/ivy-preview.after',
      sources: [
        {
          title: 'Angular 8 guide: Opting into Ivy',
          url: 'https://v8.angular.io/guide/ivy',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'web-worker',
      title: 'Web workers from the CLI',
      since: '8',
      stability: 'stable',
      category: 'tooling',
      what: '`ng generate web-worker` adds a worker file, and the build turns it into its own script.',
      why: 'A long calculation freezes the page, because JavaScript does one thing at a time. A worker runs next to the page. Setting one up used to need your own build settings.',
      before: 'v8/web-worker.before',
      after: 'v8/web-worker.after',
      sources: [
        {
          title: 'Angular 8 guide: Web workers',
          url: 'https://v8.angular.io/guide/web-worker',
          kind: 'docs',
        },
        cliRelease,
      ],
    },
    {
      id: 'mark-all-touched',
      title: 'Show every form error with one call',
      since: '8',
      stability: 'stable',
      category: 'forms',
      what: '`markAllAsTouched()` marks a form and everything in it as touched. A `FormArray` also has a `clear()` method that removes all its items.',
      why: 'Most forms show an error only after a field was touched. If a user presses Submit straight away, all errors should appear, and every project had its own helper for that.',
      before: 'v8/mark-all-touched.before',
      after: 'v8/mark-all-touched.after',
      sources: [
        {
          title: 'Angular 8 API: AbstractControl',
          url: 'https://v8.angular.io/api/forms/AbstractControl',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'builders',
      title: 'Your own CLI commands',
      since: '8',
      stability: 'stable',
      category: 'tooling',
      what: 'A builder is a function that the CLI runs for a command such as `ng build`. The API to write one is now stable.',
      why: 'You can replace a step, for example the test runner, or add a new one, without giving up the CLI.',
      after: 'v8/builders.after',
      sources: [
        {
          title: 'Angular 8 guide: CLI builders',
          url: 'https://v8.angular.io/guide/cli-builder',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'deploy',
      title: 'Publish with ng deploy',
      since: '8.3',
      stability: 'stable',
      category: 'tooling',
      what: '`ng deploy` builds your app and sends it to a host. A package for that host does the work, and `ng add` installs it.',
      why: 'Every host had its own steps after the build. Now the command is the same everywhere.',
      after: 'v8/deploy.after',
      sources: [
        deployment,
        {
          title: 'Angular CLI 8 reference: ng deploy',
          url: 'https://v8.angular.io/cli/deploy',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'bazel',
      title: 'Build with Bazel',
      since: '8',
      stability: 'experimental',
      later: { stability: 'removed', since: '10' },
      category: 'tooling',
      what: 'With `ng add @angular/bazel`, the CLI uses Bazel, the build tool from Google, behind the same commands.',
      why: 'Bazel builds only what changed and can share results between computers, which helps very large projects. It was part of Angular Labs, so it was never a supported feature.',
      after: 'v8/bazel.after',
      sources: [
        {
          title: 'Angular 8 guide: Building with Bazel',
          url: 'https://v8.angular.io/guide/bazel',
          kind: 'docs',
        },
        {
          title: '@angular/bazel 10.0.0 without CLI support',
          url: 'https://unpkg.com/@angular/bazel@10.0.0/package.json',
          kind: 'docs',
        },
      ],
    },
  ],
  smallApis: [],
  breakingChanges: [
    {
      title: '`static` is required in `@ViewChild` and `@ContentChild`',
      detail: 'Without the flag, the code does not compile.',
      replacement: '`ng update` adds the flag for you. Check every place where it left a comment.',
    },
    {
      title: '`@angular/http` is removed',
      detail: 'It was deprecated in version 5.',
      replacement: 'Use `HttpClient` from `@angular/common/http`.',
    },
    {
      title: 'TypeScript 3.4',
      detail: 'Earlier versions are no longer supported.',
    },
    {
      title: '`DOCUMENT` moved',
      detail: 'You can no longer import it from `@angular/platform-browser`.',
      replacement: 'Import it from `@angular/common`. `ng update` does this for you.',
    },
    {
      title: 'Tables keep the HTML you write',
      detail: 'Angular no longer puts a missing `<tbody>` around `<tr>`.',
      replacement: 'Write `<tbody>` yourself.',
    },
  ],
  deprecations: [
    {
      title: 'A string in `loadChildren`',
      detail: 'The standard `import()` does the same job.',
      replacement: 'Use a function with `import()`.',
    },
    {
      title: '`@angular/platform-webworker`',
      detail:
        'Running a whole app in a worker stayed an experiment. The package was removed in version 11.',
      replacement: 'Move only the slow code into a worker.',
    },
    {
      title: '`TestBed.get()` with a string',
      detail: 'The result had no type.',
      replacement: 'Use a class or an `InjectionToken`.',
    },
    {
      title: 'The Web Tracing Framework functions',
      detail:
        'Functions such as `wtfCreateScope()` were not maintained and probably worked in very few apps.',
    },
  ],
  upgrade: {
    summary:
      '`ng update` changes lazy routes, queries and some imports for you. Check the queries afterwards, because the tool can’t always know which value is right.',
    command: 'ng update @angular/core@8 @angular/cli@8',
    guide: {
      title: 'Angular update guide, 7.2 to 8.0',
      url: 'https://angular.dev/update-guide?v=7.2-8.0',
      kind: 'docs',
    },
  },
  sources: [changelog, cliRelease, deprecations, deployment, queryMigration],
};
