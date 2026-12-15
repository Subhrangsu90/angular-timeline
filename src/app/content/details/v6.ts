import { Source, VersionDetail } from '../models';

const changelog: Source = {
  title: 'Angular changelog archive, 6.x',
  url: 'https://github.com/angular/angular/blob/main/CHANGELOG_ARCHIVE.md',
  kind: 'changelog',
};
const cliRelease: Source = {
  title: 'Angular CLI 6.0.0 release notes',
  url: 'https://github.com/angular/angular-cli/releases/tag/v6.0.0',
  kind: 'changelog',
};
const diGuide: Source = {
  title: 'Angular 6 guide: Dependency injection',
  url: 'https://v6.angular.io/guide/dependency-injection',
  kind: 'docs',
};
const rxjsGuide: Source = {
  title: 'RxJS guide: Update from version 5 to 6',
  url: 'https://github.com/ReactiveX/rxjs/blob/6.x/docs_app/content/guide/v6/migration.md',
  kind: 'docs',
};
const deprecations: Source = {
  title: 'Angular 8 guide: Deprecated APIs and features',
  url: 'https://v8.angular.io/guide/deprecations',
  kind: 'docs',
};

export const v6: VersionDetail = {
  id: '6',
  background: [
    'Updating an app was manual work. You looked up matching versions, installed them one by one and fixed whatever broke.',
    'A module listed its services, so every service was in the bundle, used or not. The build could not see which ones were safe to leave out.',
    'From version 6 on, the framework, the CLI and Angular Material share one version number and come out together.',
  ],
  highlights: ['ng-update', 'provided-in', 'elements'],
  features: [
    {
      id: 'provided-in',
      title: 'Services that leave the bundle when unused',
      since: '6',
      stability: 'stable',
      category: 'di',
      what: "With `providedIn: 'root'`, a service says by itself where it belongs. You no longer add it to a module.",
      why: 'The direction is reversed: the service points at the app, and the app does not point at the service. If nothing asks for it, the build drops it. This helps libraries most, because an app often uses only a part of them.',
      before: 'v6/provided-in.before',
      after: 'v6/provided-in.after',
      sources: [diGuide, changelog],
    },
    {
      id: 'ng-update',
      title: 'ng update changes your code for you',
      since: '6',
      stability: 'stable',
      category: 'tooling',
      what: '`ng update` installs matching versions of your packages. A package can also bring a migration, a small program that changes your code to fit the new version.',
      why: 'A new major version every six months works only if updating is easy. Most breaking changes in later versions come with a migration.',
      before: 'v6/ng-update.before',
      after: 'v6/ng-update.after',
      sources: [
        cliRelease,
        {
          title: 'Angular 6 guide: Updating your projects',
          url: 'https://v6.angular.io/guide/updating',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'ng-add',
      title: 'ng add installs and sets up a package',
      since: '6',
      stability: 'stable',
      category: 'tooling',
      what: '`ng add` installs a package and then runs its setup code. One command can, for example, turn an app into one that people can install and use offline.',
      why: 'Many packages needed a page of steps after the install, and it was easy to miss one.',
      before: 'v6/ng-add.before',
      after: 'v6/ng-add.after',
      sources: [cliRelease],
    },
    {
      id: 'workspace',
      title: 'Many apps and libraries in one workspace',
      since: '6',
      stability: 'stable',
      category: 'tooling',
      what: 'The new `angular.json` file replaces `.angular-cli.json` and can hold several projects. `ng generate library` creates a library that you can share or publish.',
      why: 'Teams with more than one app had to copy shared code or set up a separate build tool for it.',
      after: 'v6/workspace.after',
      sources: [cliRelease],
    },
    {
      id: 'rxjs-6',
      title: 'RxJS 6 and its new imports',
      since: '6',
      stability: 'stable',
      category: 'reactivity',
      what: 'Angular 6 needs RxJS 6. Operators are now functions that you import and pass to `pipe()`.',
      why: 'The old imports changed every observable in the whole app. A build could not remove them, and a file could work only because another file had imported the operator.',
      before: 'v6/rxjs.before',
      after: 'v6/rxjs.after',
      sources: [
        rxjsGuide,
        {
          title: 'RxJS guide: Pipeable operators',
          url: 'https://github.com/ReactiveX/rxjs/blob/6.x/docs_app/content/guide/v6/pipeable-operators.md',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'elements',
      title: 'Angular Elements',
      since: '6',
      stability: 'experimental',
      later: { stability: 'stable', since: '7.1' },
      category: 'components',
      what: '`createCustomElement()` turns a component into a custom element, a standard that browsers understand. Any page can then use it like a normal HTML tag.',
      why: 'An Angular component worked only inside an Angular app. As a custom element, it also works in a blog, a shop system or an app built with another framework.',
      after: 'v6/elements.after',
      sources: [
        {
          title: 'Angular 6 guide: Angular Elements',
          url: 'https://v6.angular.io/guide/elements',
          kind: 'docs',
        },
        {
          title: 'Angular 6 API: createCustomElement',
          url: 'https://v6.angular.io/api/elements/createCustomElement',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'ivy-option',
      title: 'A first look at Ivy',
      since: '6',
      stability: 'experimental',
      later: { stability: 'stable', since: '9' },
      category: 'rendering',
      what: 'The `enableIvy` compiler option switches to Ivy, the next way to compile and render templates. Not every feature worked with it yet.',
      why: 'The option was there for experiments, so the team could build the new engine in the open. It became the default in version 9.',
      after: 'v6/ivy.after',
      sources: [
        {
          title: 'Angular 6 source: the enableIvy option',
          url: 'https://github.com/angular/angular/blob/6.0.0/packages/compiler-cli/src/transformers/api.ts#L178-L187',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'key-value',
      title: 'Loop over an object or a Map',
      since: '6.1',
      stability: 'stable',
      category: 'templates',
      what: 'The `keyvalue` pipe turns an object or a `Map` into a list of keys and values, sorted by key.',
      why: '`*ngFor` accepts only lists. Every component with an object needed its own helper method.',
      before: 'v6/key-value.before',
      after: 'v6/key-value.after',
      sources: [
        {
          title: 'Angular 6 API: KeyValuePipe',
          url: 'https://v6.angular.io/api/common/KeyValuePipe',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'scroll-position',
      title: 'The router remembers the scroll position',
      since: '6.1',
      stability: 'stable',
      category: 'routing',
      what: 'With `scrollPositionRestoration`, a new page starts at the top, and the Back button returns to the old position. `anchorScrolling` scrolls to the part of the page named after `#`.',
      why: 'Browsers do this on normal websites, but not when a router swaps the content. The usual workaround scrolled to the top even after Back.',
      before: 'v6/scroll-position.before',
      after: 'v6/scroll-position.after',
      sources: [
        {
          title: 'Angular 6 API: ExtraOptions',
          url: 'https://v6.angular.io/api/router/ExtraOptions',
          kind: 'docs',
        },
        changelog,
      ],
    },
  ],
  smallApis: [
    {
      title: '`inject()`, `INJECTOR` and `defineInjectable()`',
      detail: 'The building blocks behind `providedIn`. `inject()` gets a service in a factory.',
      since: '6',
      stability: 'experimental',
    },
    {
      title: '`NavigationTrigger`',
      detail:
        'Says if a navigation came from your code, from Back or Forward, or from a changed hash.',
      since: '6',
      stability: 'experimental',
    },
    {
      title: '`AbstractControlOptions`',
      detail: 'The type of the options that a form control accepts.',
      since: '6',
      stability: 'experimental',
    },
    {
      title: '`ANIMATION_MODULE_TYPE`',
      detail: 'Tells a component if animations are on or off.',
      since: '6',
      stability: 'experimental',
    },
    {
      title: '`getNumberOfCurrencyDigits()`',
      detail: 'Returns how many decimals a currency uses.',
      since: '6',
      stability: 'experimental',
    },
    {
      title: 'Virtual scrolling in `@angular/cdk-experimental`',
      detail: 'A first version for long lists. It became part of the CDK in version 7.',
      since: '6.2',
      stability: 'experimental',
    },
    {
      title: 'Drag and drop in `@angular/cdk-experimental`',
      detail: 'A first version. It also moved to the CDK in version 7.',
      since: '6.3',
      stability: 'experimental',
    },
  ],
  breakingChanges: [
    {
      title: 'TypeScript 2.7 and RxJS 6',
      detail: 'Earlier versions are no longer supported. Old RxJS imports stop working.',
      replacement: 'Install `rxjs-compat` to keep old imports working while you change them.',
    },
    {
      title: '`<template>` is removed',
      detail: 'Angular no longer treats it as its own element. It was deprecated in version 4.',
      replacement: 'Use `<ng-template>`.',
    },
    {
      title: 'No more animation functions in `@angular/core`',
      detail: 'The old imports no longer exist.',
      replacement: 'Import them from `@angular/animations`.',
    },
    {
      title: 'Empty text between tags is left out',
      detail: 'Two buttons on separate lines no longer have a gap between them.',
      replacement: 'Use CSS, write `&ngsp;`, or set `preserveWhitespaces` to `true`.',
    },
    {
      title: '`.angular-cli.json` is replaced',
      detail: 'The settings moved to `angular.json`, which has a different structure.',
      replacement: '`ng update @angular/cli` converts the file.',
    },
  ],
  deprecations: [
    {
      title: '`ngModel` together with `formControl`',
      detail: 'It mixed two ways to build a form and behaved differently from the real `ngModel`.',
      replacement: 'Use the form control alone and call `setValue()`.',
    },
    {
      title: '`ViewEncapsulation.Native`',
      detail: 'It used an old version of Shadow DOM.',
      replacement: 'Use `ViewEncapsulation.ShadowDom`, new in 6.1.',
    },
    {
      title: 'The `<ngForm>` tag',
      detail: 'Other Angular tags use a hyphen.',
      replacement: 'Use `<ng-form>`.',
    },
    {
      title: '`versionedFiles` for the service worker',
      detail: 'It did the same as `files`.',
      replacement: 'Use `files` in `ngsw-config.json`.',
    },
  ],
  upgrade: {
    summary:
      'This is the first version with a full `ng update`. The command below uses CLI 6 even if your project still has an older one. On Windows it looks different, and the update guide has that version. RxJS usually takes the most work.',
    command: 'NG_DISABLE_VERSION_CHECK=1 npx @angular/cli@6 update @angular/cli@6 @angular/core@6',
    guide: {
      title: 'Angular update guide, 5.0 to 6.0',
      url: 'https://angular.dev/update-guide?v=5.0-6.0',
      kind: 'docs',
    },
  },
  sources: [changelog, cliRelease, rxjsGuide, deprecations],
};
