import { Source, VersionDetail } from '../models';

const changelog: Source = {
  title: 'Angular changelog archive, 13.x',
  url: 'https://github.com/angular/angular/blob/main/CHANGELOG_ARCHIVE.md',
  kind: 'changelog',
};
const cliRelease: Source = {
  title: 'Angular CLI 13.0.0 release notes',
  url: 'https://github.com/angular/angular-cli/releases/tag/13.0.0',
  kind: 'changelog',
};
const updating: Source = {
  title: 'Angular 13 guide: Update to version 13',
  url: 'https://v13.angular.io/guide/update-to-latest-version',
  kind: 'docs',
};
const deprecations: Source = {
  title: 'Angular 13 guide: Deprecated APIs and features',
  url: 'https://v13.angular.io/guide/deprecations',
  kind: 'docs',
};

export const v13: VersionDetail = {
  id: '13',
  background: [
    'Every package still carried files for View Engine and for old browsers. Most apps never used them.',
    'Opening a component from code took two steps and a special object, a factory. Ivy no longer needed it, but the API did.',
    'Each build started from zero, even if only one file was different from yesterday.',
  ],
  highlights: ['package-format', 'modern-only', 'create-component'],
  features: [
    {
      id: 'create-component',
      title: 'Open a component in one step',
      since: '13',
      stability: 'stable',
      category: 'components',
      what: '`createComponent()` takes the component class. You no longer need `ComponentFactoryResolver`.',
      why: 'View Engine made a factory for each component, and you had to look it up first. With Ivy, the class itself has all the information.',
      before: 'v13/create-component.before',
      after: 'v13/create-component.after',
      sources: [
        {
          title: 'Angular 13 guide: Dynamic component loader',
          url: 'https://v13.angular.io/guide/dynamic-component-loader',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'package-format',
      title: 'Packages with Ivy code only',
      since: '13',
      stability: 'stable',
      category: 'tooling',
      what: 'Angular’s own packages no longer contain files for View Engine or ES5. `@angular/core` went from 16.2 MB with 489 files in 12.2 to 14.6 MB with 348 files.',
      why: 'The CLI had to convert older packages after each installation. A package in the new format works at once.',
      before: 'v13/package-format.before',
      after: 'v13/package-format.after',
      sources: [
        {
          title: 'Angular 13 guide: Angular package format',
          url: 'https://v13.angular.io/guide/angular-package-format',
          kind: 'docs',
        },
        updating,
      ],
    },
    {
      id: 'modern-only',
      title: 'No more code for Internet Explorer',
      since: '13',
      stability: 'stable',
      category: 'tooling',
      what: 'Angular no longer supports Internet Explorer 11. The build makes one set of files for modern browsers, and `ng update` removes the extra scripts from `polyfills.ts`.',
      why: 'Only about 1% of people still used that browser. Without it, Angular can be smaller and use newer browser features.',
      before: 'v13/modern-only.before',
      after: 'v13/modern-only.after',
      sources: [updating, cliRelease],
    },
    {
      id: 'build-cache',
      title: 'The second build is faster',
      since: '13',
      stability: 'stable',
      category: 'tooling',
      what: 'The CLI keeps its results in `.angular/cache` and uses them in the next build. This is on by default on your own computer. With `"environment": "all"`, it also works on a build server.',
      why: 'Most files do not change between two builds, so the same work was done again and again. In 12.1, you could try it with an environment variable.',
      after: 'v13/build-cache.after',
      sources: [
        {
          title: 'Angular CLI 13 reference: ng cache',
          url: 'https://v13.angular.io/cli/cache',
          kind: 'docs',
        },
        cliRelease,
      ],
    },
    {
      id: 'form-status',
      title: 'A real type for the form status',
      since: '13',
      stability: 'stable',
      category: 'forms',
      what: 'The `status` of a form field has the type `FormControlStatus`, which allows only the four real values.',
      why: 'It was any text before, so a spelling mistake was no error and the condition was never true.',
      before: 'v13/form-status.before',
      after: 'v13/form-status.after',
      sources: [
        {
          title: 'Angular 13 API: FormControlStatus',
          url: 'https://v13.angular.io/api/forms/FormControlStatus',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'version-updates',
      title: 'Follow an update of your app',
      since: '13',
      stability: 'stable',
      category: 'tooling',
      what: '`SwUpdate.versionUpdates` reports each step of an update by the service worker: found, ready or failed.',
      why: 'Before, you heard only that a new version was ready. If the download failed, your app did not know.',
      before: 'v13/version-updates.before',
      after: 'v13/version-updates.after',
      sources: [
        {
          title: 'Angular 13 guide: Service worker communication',
          url: 'https://v13.angular.io/guide/service-worker-communications',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'disabled-link',
      title: 'Turn a link off',
      since: '13',
      stability: 'stable',
      category: 'routing',
      what: 'A `routerLink` with `null` or `undefined` does nothing when you click it.',
      why: 'Both used to count as an empty address, so the link went somewhere by surprise. To turn it off, you wrote the element twice.',
      before: 'v13/disabled-link.before',
      after: 'v13/disabled-link.after',
      sources: [updating, changelog],
    },
    {
      id: 'restore-history',
      title: 'The Back button stays correct',
      since: '13',
      stability: 'stable',
      category: 'routing',
      what: 'With `canceledNavigationResolution` set to `computed`, the router puts the browser history back when a guard stops a navigation.',
      why: 'The router used to replace an entry in the history. After a stopped Back, the next Back could skip a page.',
      after: 'v13/restore-history.after',
      sources: [
        {
          title: 'Angular 13 API: ExtraOptions',
          url: 'https://v13.angular.io/api/router/ExtraOptions',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'template-warnings',
      title: 'Warnings for likely mistakes in templates',
      since: '13.2',
      stability: 'stable',
      category: 'templates',
      what: 'The compiler warns about code that is allowed but probably wrong. The first two warnings are for `([value])` and for a `??` that does nothing. You can change each one to an error or turn it off.',
      why: 'Wrong brackets are easy to write and gave no message at all. The two-way binding just did not work.',
      before: 'v13/template-warnings.before',
      after: 'v13/template-warnings.after',
      sources: [
        {
          title: 'Angular 13: Extended diagnostics',
          url: 'https://v13.angular.io/extended-diagnostics',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'default-value',
      title: 'Reset a field to its first value',
      since: '13.2',
      stability: 'stable',
      category: 'forms',
      what: 'With `initialValueIsDefault`, `reset()` goes back to the value that the field started with. Version 14 renamed the option to `nonNullable`.',
      why: 'A reset always gave `null`, even if the form started with “India”. You had to keep the first values somewhere else.',
      before: 'v13/default-value.before',
      after: 'v13/default-value.after',
      sources: [
        {
          title: 'Angular 13 API: FormControlOptions',
          url: 'https://v13.angular.io/api/forms/FormControlOptions',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'safe-calls',
      title: 'Call a method that may not exist',
      since: '13.2',
      stability: 'stable',
      category: 'templates',
      what: 'Templates accept `?.()`, as TypeScript does. If there is no method, nothing happens.',
      why: 'Templates already had `?.` for values and, since 12.1, for lists. Calls were the missing part.',
      before: 'v13/safe-calls.before',
      after: 'v13/safe-calls.after',
      sources: [changelog],
    },
    {
      id: 'optimized-image',
      title: 'Faster images, added later',
      since: '13.4',
      stability: 'stable',
      category: 'rendering',
      what: 'In April 2023, Angular 13 also got the `NgOptimizedImage` directive from newer versions. Use `ngSrc` instead of `src`, and mark the main image with `priority`.',
      why: 'It loads the most important image first and the others later. The Chrome team brought it to version 13, so that apps that could not update yet had it too.',
      before: 'v13/optimized-image.before',
      after: 'v13/optimized-image.after',
      sources: [
        {
          title: 'Angular 13 guide: NgOptimizedImage',
          url: 'https://v13.angular.io/guide/image-directive',
          kind: 'docs',
        },
        {
          title: 'Angular changelog, 13.4.0',
          url: 'https://github.com/angular/angular/blob/main/CHANGELOG.md',
          kind: 'changelog',
        },
      ],
    },
  ],
  smallApis: [],
  breakingChanges: [
    {
      title: 'View Engine is removed',
      detail: 'All apps and libraries use Ivy.',
      replacement: 'Update libraries that were never built for Ivy, or replace them.',
    },
    {
      title: 'Internet Explorer 11 is no longer supported',
      detail: 'Angular 12 was the last version that worked with it.',
    },
    {
      title: 'TypeScript 4.4 and Node.js 12.20',
      detail: 'Earlier versions are no longer supported.',
    },
    {
      title: 'A string in `loadChildren` no longer works',
      detail: 'It was deprecated in version 8.',
      replacement: 'Use a function with `import()`.',
    },
    {
      title: 'Tests clean up after themselves',
      detail: 'Some tests depend on something that an earlier test left behind.',
      replacement: '`ng update` turns the cleaning off in older projects. Turn it on when you can.',
    },
    {
      title: 'The TSLint builder is removed',
      detail: 'TSLint is no longer developed.',
      replacement: 'Use `angular-eslint`.',
    },
    {
      title: '`WrappedValue` is removed',
      detail: 'It was deprecated in version 10.',
    },
  ],
  deprecations: [
    {
      title: '`ComponentFactory` and `ComponentFactoryResolver`',
      detail: 'Ivy works with the component class. The deprecation came in 13.2.',
      replacement: 'Pass the class to `createComponent()`.',
    },
    {
      title: '`SwUpdate.available` and `SwUpdate.activated`',
      detail: '`versionUpdates` gives the same information and more.',
      replacement: 'Use `versionUpdates`.',
    },
    {
      title: '`renderModuleFactory()`',
      detail: 'Ivy has no module factories.',
      replacement: 'Use `renderModule()`.',
    },
    {
      title: '`deployUrl`',
      detail: 'It sets the address of the built files.',
      replacement: 'Use `baseHref`.',
    },
  ],
  upgrade: {
    summary:
      'Check your libraries first: each one needs a version that works with Ivy. `ng update` then changes the settings and the test setup.',
    command: 'ng update @angular/core@13 @angular/cli@13',
    guide: {
      title: 'Angular update guide, 12.0 to 13.0',
      url: 'https://angular.dev/update-guide?v=12.0-13.0',
      kind: 'docs',
    },
  },
  sources: [changelog, cliRelease, updating, deprecations],
};
