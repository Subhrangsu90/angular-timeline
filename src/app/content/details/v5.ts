import { Source, VersionDetail } from '../models';

const changelog: Source = {
  title: 'Angular changelog archive, 5.x',
  url: 'https://github.com/angular/angular/blob/main/CHANGELOG_ARCHIVE.md',
  kind: 'changelog',
};
const aotGuide: Source = {
  title: 'Angular 5 guide: Ahead-of-time compilation',
  url: 'https://v5.angular.io/guide/aot-compiler',
  kind: 'docs',
};
const deprecations: Source = {
  title: 'Angular 8 guide: Deprecated APIs and features',
  url: 'https://v8.angular.io/guide/deprecations',
  kind: 'docs',
};

export const v5: VersionDetail = {
  id: '5',
  background: [
    'A reactive form checked its fields on every key press. A person who had typed two letters of an email address already saw an error.',
    'Dates and prices came from the `Intl` code of the browser. Browsers gave different results, and some had no `Intl` at all and needed a large extra file.',
    'Building a small app still took extra options. Angular 5 made the production build do more by itself.',
  ],
  highlights: ['build-optimizer', 'update-on', 'service-worker'],
  features: [
    {
      id: 'update-on',
      title: 'Forms that wait for blur or submit',
      since: '5',
      stability: 'stable',
      category: 'forms',
      what: 'The `updateOn` option decides when a field takes its new value and is checked: on every change, when the user leaves the field, or on submit. It works for one control, a group or a template-driven form.',
      why: 'Errors can now wait until the user has finished typing. A slow check on the server also runs once instead of on every key press.',
      before: 'v5/update-on.before',
      after: 'v5/update-on.after',
      sources: [
        {
          title: 'Angular 5 API: FormControl',
          url: 'https://v5.angular.io/api/forms/FormControl',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'build-optimizer',
      title: 'The build optimizer is on by default',
      since: '5',
      stability: 'stable',
      category: 'tooling',
      what: 'A production build with Angular 5 and CLI 1.5 now runs the build optimizer. It removes the Angular decorators and marks code that can be dropped if nobody uses it.',
      why: 'Only the compiler needs decorators, yet they ended up in the browser. The tool that shrinks the code also could not tell which parts were safe to remove.',
      before: 'v5/build-optimizer.before',
      after: 'v5/build-optimizer.after',
      sources: [
        {
          title: 'Angular CLI 1.5 documentation: ng build',
          url: 'https://github.com/angular/angular-cli/blob/v1.5.0/docs/documentation/build.md',
          kind: 'docs',
        },
        {
          title: 'Build optimizer: what it does',
          url: 'https://github.com/angular/angular-cli/blob/v6.1.0/packages/angular_devkit/build_optimizer/README.md',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'locale-data',
      title: 'Dates and prices without the browser’s Intl',
      since: '5',
      stability: 'experimental',
      later: { stability: 'stable', since: '7.1' },
      category: 'templates',
      what: 'The date, number, percent and currency pipes now use Angular’s own language data. English is built in. For any other language, you load its data with `registerLocaleData()`.',
      why: 'The same page could show a date in different ways in two browsers. Now the result is the same everywhere, and the extra `Intl` file is gone.',
      before: 'v5/locale-data.before',
      after: 'v5/locale-data.after',
      sources: [
        {
          title: 'Angular 5 guide: Internationalization',
          url: 'https://v5.angular.io/guide/i18n',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'service-worker',
      title: 'Service worker support',
      since: '5',
      stability: 'experimental',
      later: { stability: 'stable', since: '7.1' },
      category: 'rendering',
      what: 'The new `@angular/service-worker` package stores the files of your app in the browser. A settings file called `ngsw-config.json` says which files to keep. `SwUpdate` tells you about a new version, and `SwPush` receives push messages.',
      why: 'The app starts quickly on a bad network, and even without one. Writing a service worker by hand is hard, and a mistake can leave people on an old version.',
      after: 'v5/service-worker.after',
      sources: [
        {
          title: 'Angular 5 guide: Service workers',
          url: 'https://v5.angular.io/guide/service-worker-intro',
          kind: 'docs',
        },
        {
          title: 'Angular 5 guide: Getting started with service workers',
          url: 'https://v5.angular.io/guide/service-worker-getting-started',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'transfer-state',
      title: 'Pass data from the server to the browser',
      since: '5',
      stability: 'experimental',
      later: { stability: 'stable', since: '7.1' },
      category: 'rendering',
      what: '`TransferState` is a small store that travels inside the HTML. The server fills it, and the browser reads it.',
      why: 'A page rendered on the server loaded its data there, and then a second time in the browser. The content could flicker, and the server did double work.',
      before: 'v5/transfer-state.before',
      after: 'v5/transfer-state.after',
      sources: [
        {
          title: 'Angular 5 API: TransferState',
          url: 'https://v5.angular.io/api/platform-browser/TransferState',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'aot-lambdas',
      title: 'Arrow functions in providers',
      since: '5',
      stability: 'stable',
      category: 'di',
      what: 'You can write an arrow function directly in `useFactory`. The compiler turns it into an exported function for you.',
      why: 'Ahead-of-time compilation used to stop with an error here. Code that worked during development failed in the production build.',
      before: 'v5/aot-lambdas.before',
      after: 'v5/aot-lambdas.after',
      sources: [aotGuide],
    },
    {
      id: 'template-type-check',
      title: 'A stricter check for templates',
      since: '5',
      stability: 'stable',
      category: 'tooling',
      what: 'With `fullTemplateTypeCheck`, the compiler checks the expressions in a template with TypeScript. With `preserveWhitespaces` set to `false`, it also leaves out empty text between tags.',
      why: 'A spelling mistake such as `person.addresss` went unnoticed until someone opened the page. Less empty text means less generated code.',
      after: 'v5/template-type-check.after',
      sources: [aotGuide, changelog],
    },
    {
      id: 'static-injector',
      title: 'An injector without Reflect',
      since: '5',
      stability: 'stable',
      category: 'di',
      what: '`Injector.create()` builds an injector from a plain list of services and what each one needs.',
      why: 'The old injector looked up constructor types while the app was running. For that, every app needed the Reflect polyfill in its download.',
      before: 'v5/static-injector.before',
      after: 'v5/static-injector.after',
      sources: [
        deprecations,
        {
          title: 'Angular 5 API: Injector',
          url: 'https://v5.angular.io/api/core/Injector',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'custom-zone',
      title: 'Start an app without Zone.js',
      since: '5',
      stability: 'stable',
      category: 'reactivity',
      what: 'The `ngZone` option starts an app with your own zone, or with `noop` for no zone at all. Without a zone, your code has to start change detection.',
      why: 'Zone.js costs time and size, and some apps want full control. It took until version 21 for new apps to leave Zone.js out by default.',
      after: 'v5/custom-zone.after',
      sources: [
        {
          title: 'Angular 5 source: BootstrapOptions',
          url: 'https://github.com/angular/angular/blob/5.0.0/packages/core/src/application_ref.ts#L161-L175',
          kind: 'docs',
        },
        changelog,
      ],
    },
  ],
  smallApis: [
    {
      title: '`getLocaleDateFormat()` and other locale functions',
      detail: 'Read formats, names of days and number symbols from the language data.',
      since: '5',
      stability: 'experimental',
    },
    {
      title: '`ActivationStart`, `ChildActivationStart` and their end events',
      detail: 'Tell you when the router turns on one single route.',
      since: '5',
      stability: 'experimental',
    },
    {
      title: '`BEFORE_APP_SERIALIZED`',
      detail: 'Runs your function just before the server writes the HTML.',
      since: '5',
      stability: 'experimental',
    },
    {
      title: '`downgradeModule()`',
      detail: 'Loads the Angular part of an AngularJS app only when it is needed.',
      since: '5',
      stability: 'experimental',
    },
    {
      title: '`@angular/bazel`',
      detail: 'Builds Angular code with Bazel, the build tool from Google.',
      since: '5',
      stability: 'experimental',
    },
    {
      title: '`JitCompilerFactory`',
      detail: 'Creates the compiler that runs in the browser.',
      since: '5.1',
      stability: 'experimental',
    },
    {
      title: '`getCurrencySymbol()`',
      detail: 'Returns the symbol for a currency code, such as € for EUR.',
      since: '5.2',
      stability: 'experimental',
    },
  ],
  breakingChanges: [
    {
      title: 'TypeScript 2.4',
      detail: 'Earlier versions are no longer supported.',
    },
    {
      title: 'Other languages need their data',
      detail: 'Setting `LOCALE_ID` alone is not enough any more. Only `en-US` is built in.',
      replacement: 'Call `registerLocaleData()` for each language you use.',
    },
    {
      title: 'The pipes show some values differently',
      detail:
        'The currency pipe shows `$4.99` instead of `USD4.99`. The percent pipe rounds to whole numbers. Some letters in date formats have a new meaning.',
      replacement: 'Set the format yourself, or use `DeprecatedI18NPipesModule` for a while.',
    },
    {
      title: '`OpaqueToken` and `NgFor` are removed',
      detail: 'Both were deprecated in version 4. `*ngFor` in a template still works.',
      replacement: 'Use `InjectionToken` and `NgForOf`.',
    },
    {
      title: 'Platform providers must list their dependencies',
      detail:
        'This affects only providers that you pass to functions such as `platformBrowserDynamic()`.',
      replacement: 'Add a `deps` list.',
    },
  ],
  deprecations: [
    {
      title: '`@angular/http`',
      detail: 'The new client is now stable. The old package was removed in version 8.',
      replacement: 'Use `HttpClient` from `@angular/common/http`.',
    },
    {
      title: '`ReflectiveInjector`',
      detail: 'It needs the Reflect polyfill.',
      replacement: 'Use `Injector.create()`.',
    },
    {
      title: 'A boolean in the currency pipe',
      detail: '`true` and `false` did not say what they do.',
      replacement: 'Use `code`, `symbol` or `symbol-narrow`.',
    },
    {
      title: 'Comments that mark text for translation',
      detail: '`<!-- i18n -->` around text will go away.',
      replacement: 'Use `<ng-container i18n>`.',
    },
  ],
  upgrade: {
    summary:
      'Change the versions yourself, because `ng update` did not exist yet. Then check every date, number and price on your pages.',
    command:
      'npm install @angular/animations@5 @angular/common@5 @angular/compiler@5 @angular/compiler-cli@5 @angular/core@5 @angular/forms@5 @angular/platform-browser@5 @angular/platform-browser-dynamic@5 @angular/router@5 rxjs@5.5 typescript@2.4',
    guide: {
      title: 'Angular update guide, 4.0 to 5.0',
      url: 'https://angular.dev/update-guide?v=4.0-5.0',
      kind: 'docs',
    },
  },
  sources: [changelog, aotGuide, deprecations],
};
