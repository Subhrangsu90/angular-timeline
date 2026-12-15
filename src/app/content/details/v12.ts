import { Source, VersionDetail } from '../models';

const changelog: Source = {
  title: 'Angular changelog archive, 12.x',
  url: 'https://github.com/angular/angular/blob/main/CHANGELOG_ARCHIVE.md',
  kind: 'changelog',
};
const cliRelease: Source = {
  title: 'Angular CLI 12.0.0 release notes',
  url: 'https://github.com/angular/angular-cli/releases/tag/v12.0.0',
  kind: 'changelog',
};
const updating: Source = {
  title: 'Angular 12 guide: Updating to version 12',
  url: 'https://v12.angular.io/guide/updating-to-version-12',
  kind: 'docs',
};
const deprecations: Source = {
  title: 'Angular 12 guide: Deprecated APIs and features',
  url: 'https://v12.angular.io/guide/deprecations',
  kind: 'docs',
};

export const v12: VersionDetail = {
  id: '12',
  background: [
    'Ivy had been the default for over a year, but View Engine was still there. Angular had to support two engines at once.',
    'New projects started with loose settings. You had to know about `--strict` and `--prod`, and an app built without `--prod` was large and slow.',
    'Templates knew fewer JavaScript features than the code next to them.',
  ],
  highlights: ['production-default', 'strict-default', 'nullish'],
  features: [
    {
      id: 'nullish',
      title: '?? in templates',
      since: '12',
      stability: 'stable',
      category: 'templates',
      what: 'The `??` operator from JavaScript also works in templates. It shows the second value when the first is `null` or `undefined`.',
      why: 'Without it, you wrote a long condition. The short way, `||`, also replaces `0` and empty text, which is often wrong.',
      before: 'v12/nullish.before',
      after: 'v12/nullish.after',
      sources: [changelog],
    },
    {
      id: 'production-default',
      title: 'ng build makes a production build',
      since: '12',
      stability: 'stable',
      category: 'tooling',
      what: 'In new projects, `ng build` gives you a small, fast app without any option. `ng serve` still uses development settings. Older projects can change with an extra command.',
      why: 'It was easy to forget `--prod` and publish a development build by mistake.',
      before: 'v12/production-default.before',
      after: 'v12/production-default.after',
      sources: [updating, cliRelease],
    },
    {
      id: 'strict-default',
      title: 'New projects are strict',
      since: '12',
      stability: 'stable',
      category: 'tooling',
      what: '`ng new` turns on strict mode for TypeScript and templates. It no longer asks, as it did in version 11. Use `--strict=false` to leave it out.',
      why: 'Strict projects have fewer hidden mistakes, and `ng update` can change their code more safely.',
      after: 'v12/strict-default.after',
      sources: [
        {
          title: 'Angular 12 guide: Strict mode',
          url: 'https://v12.angular.io/guide/strict-mode',
          kind: 'docs',
        },
        updating,
      ],
    },
    {
      id: 'webpack-5',
      title: 'Webpack 5 for everyone',
      since: '12',
      stability: 'stable',
      category: 'tooling',
      what: 'The CLI builds every app with Webpack 5, which was a preview in version 11. Most projects need no changes, but web workers have a new notation.',
      why: 'Webpack 4 was no longer enough for faster builds. The new worker notation is also the standard one, so the browser understands it too.',
      before: 'v12/webpack-5.before',
      after: 'v12/webpack-5.after',
      sources: [updating, cliRelease],
    },
    {
      id: 'inline-styles',
      title: 'Sass inside a component',
      since: '12',
      stability: 'stable',
      category: 'components',
      what: 'The styles in a component’s own file can use Sass or Less. You choose the language once, with `inlineStyleLanguage` in `angular.json`.',
      why: 'Inline styles had to be plain CSS. Small components needed a separate file only to use Sass.',
      before: 'v12/inline-styles.before',
      after: 'v12/inline-styles.after',
      sources: [updating, cliRelease],
    },
    {
      id: 'http-context',
      title: 'Give an interceptor extra information',
      since: '12',
      stability: 'stable',
      category: 'http',
      what: 'A request can carry an `HttpContext` with your own values. Interceptors can read them, and they are never sent to the server.',
      why: 'Sometimes one request needs a different treatment, such as no login token. People used made-up headers for this, which could end up on the server.',
      before: 'v12/http-context.before',
      after: 'v12/http-context.after',
      sources: [
        {
          title: 'Angular 12 guide: Passing metadata to interceptors',
          url: 'https://v12.angular.io/guide/http#passing-metadata-to-interceptors',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'min-max',
      title: 'min and max are checked',
      since: '12',
      stability: 'stable',
      category: 'forms',
      what: 'A form now checks the `min` and `max` attributes of a number field.',
      why: 'Angular already did this for `required` and `maxlength`, but it ignored `min` and `max`. Version 4.2 had tried it and took it out again.',
      before: 'v12/min-max.before',
      after: 'v12/min-max.after',
      sources: [
        {
          title: 'Angular 12 API: MaxValidator',
          url: 'https://v12.angular.io/api/forms/MaxValidator',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'library-format',
      title: 'Libraries are published with Ivy',
      since: '12',
      stability: 'stable',
      category: 'tooling',
      what: 'New libraries use the “partial” Ivy format, a preview since 11.1. An existing library changes one setting. Apps need Angular 12 or later to use it.',
      why: 'Most libraries on npm still used View Engine, and the CLI had to convert them in every app. View Engine could go only after the libraries had changed.',
      before: 'v12/library-format.before',
      after: 'v12/library-format.after',
      sources: [
        {
          title: 'Angular 12 guide: Building libraries with Ivy',
          url: 'https://v12.angular.io/guide/creating-libraries#building-libraries-with-ivy',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'initializer',
      title: 'Start the app after an observable',
      since: '12',
      stability: 'stable',
      category: 'di',
      what: 'Code in `APP_INITIALIZER` runs before the app starts. It can now return an observable, and Angular waits until it completes.',
      why: '`HttpClient` returns observables, but Angular waited only for promises. If you forgot to convert it, the app started too early.',
      before: 'v12/initializer.before',
      after: 'v12/initializer.after',
      sources: [
        {
          title: 'Angular 12 API: APP_INITIALIZER',
          url: 'https://v12.angular.io/api/core/APP_INITIALIZER',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'active-link',
      title: 'Choose when a link is active',
      since: '12',
      stability: 'stable',
      category: 'routing',
      what: '`routerLinkActiveOptions` lets you decide for each part of the address if it has to match.',
      why: 'Before, you could choose only “everything” or “the beginning”. With “everything”, a menu link lost its colour as soon as the address got a page number.',
      before: 'v12/active-link.before',
      after: 'v12/active-link.after',
      sources: [
        {
          title: 'Angular 12 API: IsActiveMatchOptions',
          url: 'https://v12.angular.io/api/router/IsActiveMatchOptions',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'template-syntax',
      title: 'Shorter templates',
      since: '12.1',
      stability: 'stable',
      category: 'templates',
      what: 'Templates accept `{ name }` for `{ name: name }`, and `?.[0]` to read from a list that may not exist.',
      why: 'TypeScript code had both already. People tried them in templates and got an error.',
      before: 'v12/template-syntax.before',
      after: 'v12/template-syntax.after',
      sources: [changelog],
    },
    {
      id: 'test-teardown',
      title: 'Tests that clean up',
      since: '12.1',
      stability: 'stable',
      category: 'testing',
      what: 'With `destroyAfterEach`, Angular removes the module, its services and its styles after every test. It is the default in new apps since 12.2, and in all apps since version 13.',
      why: 'Only the component was removed before. Services kept running and styles stayed in the page, so tests got slower and could disturb each other.',
      after: 'v12/test-teardown.after',
      sources: [
        {
          title: 'Angular 12 API: ModuleTeardownOptions',
          url: 'https://v12.angular.io/api/core/testing/ModuleTeardownOptions',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'add-validators',
      title: 'Add or remove one form rule',
      since: '12.2',
      stability: 'stable',
      category: 'forms',
      what: '`addValidators()`, `removeValidators()` and `hasValidator()` change or find one rule of a form field.',
      why: 'With `setValidators()`, you always replaced the whole list, so you had to know and repeat all the other rules.',
      before: 'v12/add-validators.before',
      after: 'v12/add-validators.after',
      sources: [
        {
          title: 'Angular 12 API: AbstractControl',
          url: 'https://v12.angular.io/api/forms/AbstractControl',
          kind: 'docs',
        },
        changelog,
      ],
    },
  ],
  smallApis: [
    {
      title: 'Import WebAssembly files',
      detail: 'Code from languages such as Rust or C can be part of the build.',
      since: '12',
      stability: 'experimental',
    },
    {
      title: '`executeBrowserBuilder()` and similar functions',
      detail: 'Start a CLI build from your own code. They got this label in version 12.',
      since: '12',
      stability: 'experimental',
    },
    {
      title: '`NG_PERSISTENT_BUILD_CACHE`',
      detail:
        'An environment variable that keeps build results on disk. Version 13 does this by default.',
      since: '12.1',
      stability: 'preview',
    },
  ],
  breakingChanges: [
    {
      title: 'TypeScript 4.2 and Node.js 12',
      detail: 'Earlier versions are no longer supported.',
    },
    {
      title: 'Apps can’t use View Engine',
      detail: '`"enableIvy": false` has no effect in an app.',
      replacement: 'Remove it and fix what breaks with Ivy.',
    },
    {
      title: 'Web workers have a new notation',
      detail: 'The old one no longer works with Webpack 5.',
      replacement:
        'Write `new Worker(new URL(…, import.meta.url))`. `ng update` does this for you.',
    },
    {
      title: '`min` and `max` can make a form invalid',
      detail: 'Forms ignored them on number fields before.',
      replacement: 'Check forms that have these attributes.',
    },
    {
      title: 'The router `fragment` can be `null`',
      detail: 'The type now says what really happens when an address has no `#`.',
      replacement: 'Add a check for `null`.',
    },
    {
      title: 'No Stylus for new components',
      detail: 'Only 0.3% of CLI users chose it.',
      replacement: 'Use CSS, Sass or Less.',
    },
  ],
  deprecations: [
    {
      title: 'View Engine',
      detail: 'Only libraries could still use it. Version 13 removed it.',
      replacement: 'Build your library with Ivy.',
    },
    {
      title: 'Internet Explorer 11',
      detail:
        'About 1% of people used it in March 2021, and it kept Angular from using newer browser features.',
    },
    {
      title: 'Old IDs for translated texts',
      detail: 'They were tied to View Engine.',
      replacement: 'Run `localize-migrate` to change your translation files.',
    },
    {
      title: 'Protractor in the CLI',
      detail: 'New apps no longer include it. The deprecation came in 12.1.',
      replacement: 'Choose another tool for end-to-end tests.',
    },
  ],
  upgrade: {
    summary:
      'Your project keeps its old build settings. To get production builds by default, also run `ng update @angular/cli@12 --migrate-only production-by-default`.',
    command: 'ng update @angular/core@12 @angular/cli@12',
    guide: {
      title: 'Angular update guide, 11.0 to 12.0',
      url: 'https://angular.dev/update-guide?v=11.0-12.0',
      kind: 'docs',
    },
  },
  sources: [changelog, cliRelease, updating, deprecations],
};
