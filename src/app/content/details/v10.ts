import { Source, VersionDetail } from '../models';

const changelog: Source = {
  title: 'Angular changelog archive, 10.x',
  url: 'https://github.com/angular/angular/blob/main/CHANGELOG_ARCHIVE.md',
  kind: 'changelog',
};
const cliRelease: Source = {
  title: 'Angular CLI 10.0.0 release notes',
  url: 'https://github.com/angular/angular-cli/releases/tag/v10.0.0',
  kind: 'changelog',
};
const cliRelease101: Source = {
  title: 'Angular CLI 10.1.0 release notes',
  url: 'https://github.com/angular/angular-cli/releases/tag/v10.1.0',
  kind: 'changelog',
};
const updating: Source = {
  title: 'Angular 10 guide: Updating to version 10',
  url: 'https://v10.angular.io/guide/updating-to-version-10',
  kind: 'docs',
};

export const v10: VersionDetail = {
  id: '10',
  background: [
    'Angular 9 had arrived only four months earlier, with a completely new engine. Version 10 is smaller and mostly tidies up.',
    'New apps still supported many old browsers by default, so most of them were built twice: once for modern and once for old browsers.',
    'Ivy had made strict checks possible, but you had to find and turn on each setting yourself.',
  ],
  highlights: ['strict', 'modern-browsers', 'commonjs-warning'],
  features: [
    {
      id: 'strict',
      title: 'Strict mode for new apps',
      since: '10',
      stability: 'stable',
      category: 'tooling',
      what: '`ng new --strict` turns on strict TypeScript, strict templates and lower size limits together. In version 9, the same option changed only the TypeScript settings. Version 12 made it the default.',
      why: 'Strict settings find mistakes early, but adding them to a finished app is a lot of work. It is easiest to start with them.',
      after: 'v10/strict.after',
      sources: [
        {
          title: 'Angular 10 guide: Strict mode',
          url: 'https://v10.angular.io/guide/strict-mode',
          kind: 'docs',
        },
        cliRelease,
      ],
    },
    {
      id: 'modern-browsers',
      title: 'New apps are built for modern browsers',
      since: '10',
      stability: 'stable',
      category: 'tooling',
      what: 'The list of browsers in a new app is shorter. Nothing on it needs ES5, so the build makes one set of files instead of two. An app that you update keeps its old list.',
      why: 'The old list contained rarely used browsers. They made the build slower and the styles longer for everyone.',
      before: 'v10/modern-browsers.before',
      after: 'v10/modern-browsers.after',
      sources: [
        {
          title: 'Angular CLI 10 source: browser list of a new app',
          url: 'https://github.com/angular/angular-cli/blob/v10.0.0/packages/schematics/angular/application/files/.browserslistrc.template',
          kind: 'docs',
        },
        cliRelease,
      ],
    },
    {
      id: 'commonjs-warning',
      title: 'A warning for packages that make the app big',
      since: '10',
      stability: 'stable',
      category: 'tooling',
      what: 'The build warns you when your app uses a CommonJS package, the older format from Node.js. You can allow a package in `angular.json` to hide its warning.',
      why: 'Build tools can’t remove the unused parts of a CommonJS package well. One import can add the whole package to your app, and nobody told you.',
      before: 'v10/commonjs-warning.before',
      after: 'v10/commonjs-warning.after',
      sources: [
        {
          title: 'Angular 10 guide: CommonJS dependencies',
          url: 'https://v10.angular.io/guide/build#configuring-commonjs-dependencies',
          kind: 'docs',
        },
        cliRelease,
      ],
    },
    {
      id: 'can-load-redirect',
      title: 'CanLoad guards can redirect',
      since: '10',
      stability: 'stable',
      category: 'routing',
      what: 'A `CanLoad` guard, which decides if a part of the app may be downloaded, can return a `UrlTree` to send the user to another page.',
      why: 'Other guards could do this since version 7.1. In a `CanLoad` guard, you still had to start a second navigation by hand.',
      before: 'v10/can-load-redirect.before',
      after: 'v10/can-load-redirect.after',
      sources: [
        {
          title: 'Angular 10 API: CanLoad',
          url: 'https://v10.angular.io/api/router/CanLoad',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'localize-code',
      title: 'Translate text in your code',
      since: '10.1',
      stability: 'stable',
      category: 'tooling',
      what: 'Mark a text in TypeScript with `$localize`, and the CLI adds it to the file for your translators. In 10.1 you needed the `--ivy` option for this.',
      why: 'Before, the tool found only texts in templates. Messages in your code, for example in an `alert()`, were left out.',
      after: 'v10/localize-code.after',
      sources: [changelog, cliRelease101],
    },
    {
      id: 'translation-files',
      title: 'Several translation files for one language',
      since: '10.1',
      stability: 'stable',
      category: 'tooling',
      what: 'A language in `angular.json` can have a list of files. The build puts them together.',
      why: 'Libraries and teams can keep their own files, and nobody has to join them by hand.',
      after: 'v10/translation-files.after',
      sources: [cliRelease101, changelog],
    },
    {
      id: 'wait-for-async',
      title: 'A clearer name for async in tests',
      since: '10.1',
      stability: 'stable',
      category: 'testing',
      what: 'The test helper `async()` is now called `waitForAsync()`. It works the same.',
      why: 'JavaScript has its own `async` keyword, which does something else. The two looked alike and were easy to mix up.',
      before: 'v10/wait-for-async.before',
      after: 'v10/wait-for-async.after',
      sources: [
        {
          title: 'Angular 10 API: waitForAsync',
          url: 'https://v10.angular.io/api/core/testing/waitForAsync',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'query-token',
      title: 'Find a component by what it offers',
      since: '10.1',
      stability: 'stable',
      category: 'components',
      what: '`@ViewChild` and the other queries accept an `InjectionToken`. They find any component that provides it.',
      why: 'A query by class works for that one class only. With a token, a parent can work with different components that share the same methods.',
      after: 'v10/query-token.after',
      sources: [changelog],
    },
  ],
  smallApis: [],
  breakingChanges: [
    {
      title: 'TypeScript 3.9',
      detail: 'Earlier versions are no longer supported.',
    },
    {
      title: 'A class that uses Angular must have a decorator',
      detail: 'Version 9 only warned about some of them. Now the build stops.',
      replacement: '`ng update` adds the missing decorators.',
    },
    {
      title: '`ModuleWithProviders` needs a type',
      detail: 'It was deprecated without one in version 9.',
      replacement: 'Write `ModuleWithProviders<MyModule>`. `ng update` does this for you.',
    },
    {
      title: 'Number fields report a change once',
      detail:
        'They no longer listen to the `change` event, which was there for Internet Explorer 9.',
      replacement: 'Use the `input` event in tests.',
    },
    {
      title: 'An empty resolver stops the navigation',
      detail: 'This happens when a resolver finishes without a value.',
      replacement: 'Return a value, for example with `defaultIfEmpty()`.',
    },
    {
      title: 'Bazel is no longer part of the CLI',
      detail: 'It was an experiment from version 8.',
      replacement: 'Use the Bazel project `rules_nodejs`.',
    },
  ],
  deprecations: [
    {
      title: 'Internet Explorer 9, 10 and Mobile',
      detail: 'They make Angular larger and harder to improve. Version 11 removed them.',
    },
    {
      title: '`WrappedValue`',
      detail: 'It forced an update for a value that had not changed. Few apps used it.',
    },
  ],
  upgrade: {
    summary:
      'This is a small step for most apps. `ng update` also renames `browserslist` to `.browserslistrc` for you.',
    command: 'npx @angular/cli@10 update @angular/core@10 @angular/cli@10',
    guide: {
      title: 'Angular update guide, 9.1 to 10.0',
      url: 'https://angular.dev/update-guide?v=9.1-10.0',
      kind: 'docs',
    },
  },
  sources: [changelog, cliRelease, cliRelease101, updating],
};
