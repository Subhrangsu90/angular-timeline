import { Source, VersionDetail } from '../models';

const changelog: Source = {
  title: 'Angular changelog archive, 9.x',
  url: 'https://github.com/angular/angular/blob/main/CHANGELOG_ARCHIVE.md',
  kind: 'changelog',
};
const cliRelease: Source = {
  title: 'Angular CLI 9.0.0 release notes',
  url: 'https://github.com/angular/angular-cli/releases/tag/v9.0.0',
  kind: 'changelog',
};
const updating: Source = {
  title: 'Angular 9 guide: Updating to version 9',
  url: 'https://v9.angular.io/guide/updating-to-version-9',
  kind: 'docs',
};
const ivy: Source = {
  title: 'Angular 9 guide: Ivy',
  url: 'https://v9.angular.io/guide/ivy',
  kind: 'docs',
};
const deprecations: Source = {
  title: 'Angular 9 guide: Deprecated APIs and features',
  url: 'https://v9.angular.io/guide/deprecations',
  kind: 'docs',
};

export const v9: VersionDetail = {
  id: '9',
  background: [
    'Since version 4, an engine called View Engine had turned templates into code. It put that code in separate files, next to your components.',
    'Development and production also used different compilers by default. A mistake in a template could stay hidden until you built the app for production.',
    'Version 8 had a preview of Ivy, a new engine written to replace View Engine.',
  ],
  highlights: ['ivy', 'strict-templates', 'test-harness'],
  features: [
    {
      id: 'ivy',
      title: 'Ivy is the new engine for every app',
      since: '9',
      stability: 'stable',
      category: 'rendering',
      what: 'Ivy is now the compiler and the engine that draws your components. You change nothing in most apps. If something breaks, set `enableIvy` to `false` to go back to View Engine for now.',
      why: 'Ivy puts everything about a component inside the component itself, with no second file. That makes builds faster, and it made later features such as strict template checks possible.',
      before: 'v9/ivy.before',
      after: 'v9/ivy.after',
      sources: [
        ivy,
        {
          title: 'Angular 9 guide: Ivy compatibility',
          url: 'https://v9.angular.io/guide/ivy-compatibility',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'entry-components',
      title: 'No more entryComponents',
      since: '9',
      stability: 'stable',
      category: 'components',
      what: 'You can open any component from code, for example a dialog. The `entryComponents` list does nothing in Ivy, and you can delete it.',
      why: 'View Engine left out components that no template used, unless you listed them. People forgot the list and got an error only when the dialog opened.',
      before: 'v9/entry-components.before',
      after: 'v9/entry-components.after',
      sources: [deprecations, updating],
    },
    {
      id: 'strict-templates',
      title: 'Templates with strict types',
      since: '9',
      stability: 'stable',
      category: 'templates',
      what: 'With `strictTemplates` set to `true` in `tsconfig.json`, the compiler checks every value that you pass to a component, including values inside `*ngFor`. It needs Ivy.',
      why: 'TypeScript checked your classes, but many values in templates counted as `any`. A wrong value reached the browser.',
      before: 'v9/strict-templates.before',
      after: 'v9/strict-templates.after',
      sources: [
        {
          title: 'Angular 9 guide: Template type checking',
          url: 'https://v9.angular.io/guide/template-typecheck',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'aot',
      title: 'One compiler for development and production',
      since: '9',
      stability: 'stable',
      category: 'tooling',
      what: '`ng serve` and `ng build` now compile templates ahead of time by default, as the production build already did.',
      why: 'With Ivy, this compiler is fast enough for daily work. You see a template error while you write it, not on the day of the release.',
      before: 'v9/aot.before',
      after: 'v9/aot.after',
      sources: [ivy, updating],
    },
    {
      id: 'localize',
      title: 'One build for all languages',
      since: '9',
      stability: 'stable',
      category: 'tooling',
      what: 'The CLI builds the app once and then makes a copy for each language. You list the languages in `angular.json` and add the new package `@angular/localize`.',
      why: 'Before, every language needed its own full build. With many languages, this took a long time.',
      before: 'v9/localize.before',
      after: 'v9/localize.after',
      sources: [
        {
          title: 'Angular 9 guide: Internationalisation',
          url: 'https://v9.angular.io/guide/i18n',
          kind: 'docs',
        },
        cliRelease,
      ],
    },
    {
      id: 'test-harness',
      title: 'Harnesses for component tests',
      since: '9',
      stability: 'stable',
      category: 'testing',
      what: 'A harness is a small class that knows the HTML of one component. Tests call its methods, such as `add()`. It is part of the Angular CDK and works in unit tests and end-to-end tests.',
      why: 'Tests used to search the HTML themselves. A small change in a template could break many tests, even if the component still worked.',
      before: 'v9/test-harness.before',
      after: 'v9/test-harness.after',
      sources: [
        {
          title: 'Angular CDK 9 guide: Test harnesses',
          url: 'https://github.com/angular/components/blob/9.0.0/src/cdk/testing/test-harnesses.md',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'testbed-inject',
      title: 'Services with a type in tests',
      since: '9',
      stability: 'stable',
      category: 'testing',
      what: '`TestBed.inject()` returns a service with its real type. It replaces `TestBed.get()`.',
      why: '`TestBed.get()` returned `any`, so the editor could not help, and a wrong method name was no error.',
      before: 'v9/testbed-inject.before',
      after: 'v9/testbed-inject.after',
      sources: [
        {
          title: 'Angular 9 API: TestBed',
          url: 'https://v9.angular.io/api/core/testing/TestBed',
          kind: 'docs',
        },
        deprecations,
      ],
    },
    {
      id: 'provided-in',
      title: 'Two more places for a service',
      since: '9',
      stability: 'stable',
      category: 'di',
      what: '`providedIn` also accepts `any`, which gives each part that loads later its own copy, and `platform`, which shares one copy between all Angular apps on the page.',
      why: 'With `root`, there is always one copy for each app. That does not fit a service with private data for one part, or several apps on one page. Version 15 deprecated `any`, because it was confusing.',
      after: 'v9/provided-in.after',
      sources: [
        {
          title: 'Angular 9 API: Injectable',
          url: 'https://v9.angular.io/api/core/Injectable',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'debug',
      title: 'Look at a component from the console',
      since: '9',
      stability: 'stable',
      category: 'tooling',
      what: 'In development, the browser console has a global `ng` object. `ng.getComponent()` gives you the component behind an element, and `ng.applyChanges()` updates the page.',
      why: 'You can check or change a value in the running app without adding `console.log()` to your code.',
      after: 'v9/debug.after',
      sources: [
        {
          title: 'Angular 9 API: global debugging functions',
          url: 'https://v9.angular.io/api/core/global',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'event-coalescing',
      title: 'Fewer checks for one click',
      since: '9',
      stability: 'stable',
      category: 'rendering',
      what: 'With `ngZoneEventCoalescing`, Angular checks the page once for an event, even if several elements listen to it. It is off by default.',
      why: 'A click travels from the button to all elements around it. Each listener on the way started another check of the whole app.',
      after: 'v9/event-coalescing.after',
      sources: [changelog],
    },
  ],
  smallApis: [
    {
      title: '`--experimentalRollupPass` in the CLI',
      detail:
        'Joins your files with Rollup first, and then gives them to Webpack. Removed in version 12.',
      since: '9',
      stability: 'experimental',
    },
  ],
  breakingChanges: [
    {
      title: 'TypeScript 3.6 or 3.7',
      detail: 'Earlier versions are no longer supported. Angular 9.1 added TypeScript 3.8.',
    },
    {
      title: 'Styles and classes follow fixed rules',
      detail: 'When several bindings set the same style, the most specific one wins.',
      replacement: 'Check elements that get the same style from several places.',
    },
    {
      title: 'Classes that use Angular need a decorator',
      detail: 'This includes base classes and services without `@Injectable()`.',
      replacement: '`ng update` adds most of them for you.',
    },
    {
      title: '`Renderer` is removed',
      detail: 'It was deprecated in version 4.',
      replacement: 'Use `Renderer2`. `ng update` does this for you.',
    },
    {
      title: 'HammerJS is no longer included',
      detail: 'Touch gestures stop working until you turn them on.',
      replacement: 'Import `HammerModule` if you use them.',
    },
    {
      title: 'Translated apps need `@angular/localize`',
      detail: 'Without it, an app with `i18n` in its templates does not start.',
      replacement: 'Run `ng add @angular/localize`.',
    },
  ],
  deprecations: [
    {
      title: '`entryComponents`',
      detail: 'Ivy does not need it.',
      replacement: 'Delete it.',
    },
    {
      title: '`TestBed.get()`',
      detail: 'The result has no type.',
      replacement: 'Use `TestBed.inject()`.',
    },
    {
      title: '`ModuleWithProviders` without a type',
      detail: 'Ivy has to know which module it contains.',
      replacement: 'Write `ModuleWithProviders<MyModule>`.',
    },
  ],
  upgrade: {
    summary:
      'First update to the latest version 8. Then run the command below. On Windows it looks different, and the update guide has that version. Test the app well, because the whole engine is new.',
    command: 'NG_DISABLE_VERSION_CHECK=1 npx @angular/cli@9 update @angular/cli@9 @angular/core@9',
    guide: {
      title: 'Angular update guide, 8.2 to 9.0',
      url: 'https://angular.dev/update-guide?v=8.2-9.0',
      kind: 'docs',
    },
  },
  sources: [changelog, cliRelease, updating, ivy, deprecations],
};
