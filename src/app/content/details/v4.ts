import { Source, VersionDetail } from '../models';

const changelog: Source = {
  title: 'Angular changelog archive, 4.x',
  url: 'https://github.com/angular/angular/blob/main/CHANGELOG_ARCHIVE.md',
  kind: 'changelog',
};
const httpGuide: Source = {
  title: 'Angular 4 guide: HttpClient',
  url: 'https://v4.angular.io/guide/http',
  kind: 'docs',
};
const animationsGuide: Source = {
  title: 'Angular 4 guide: Animations',
  url: 'https://v4.angular.io/guide/animations',
  kind: 'docs',
};

export const v4: VersionDetail = {
  id: '4',
  background: [
    'Angular 2 had been out for six months. Its compiled templates were large, and every app carried the animation code, even an app without animations.',
    'Templates had a condition but no “else”. You wrote the condition twice, once the right way round and once reversed.',
    'Angular 4 works with most Angular 2 code. The version jumped from 2 to 4 because the router package already had a number 3.',
  ],
  features: [
    {
      id: 'ng-if-else',
      title: 'An else for ngIf',
      since: '4',
      stability: 'stable',
      category: 'templates',
      what: '`*ngIf` can now show another template when the condition is false. With `as`, it also keeps the result in a variable for use inside the block.',
      why: 'The old way used the `async` pipe several times, and each one subscribed again. One subscription is enough now, and the loading text is easy to add.',
      before: 'v4/ng-if-else.before',
      after: 'v4/ng-if-else.after',
      sources: [
        {
          title: 'Angular 4 API: NgIf',
          url: 'https://v4.angular.io/api/common/NgIf',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'view-engine',
      title: 'View Engine makes compiled templates smaller',
      since: '4',
      stability: 'stable',
      category: 'rendering',
      what: 'A new engine renders the templates. The compiler now writes a short description of each template, and shared code in Angular does the work. You don’t change anything in your app.',
      why: 'Angular 2 wrote a full class for every template, so a big app became a big download. The team expected the generated code to shrink by more than half in some cases.',
      before: 'v4/view-engine.before',
      after: 'v4/view-engine.after',
      sources: [changelog],
    },
    {
      id: 'animations-package',
      title: 'Animations in their own package',
      since: '4',
      stability: 'experimental',
      later: { stability: 'stable', since: '7.1' },
      category: 'components',
      what: 'Animations moved out of `@angular/core` into `@angular/animations`. They work only if you import `BrowserAnimationsModule`. For tests there is `NoopAnimationsModule`, which skips them.',
      why: 'An app without animations no longer downloads the code for them.',
      before: 'v4/animations-package.before',
      after: 'v4/animations-package.after',
      sources: [animationsGuide, changelog],
    },
    {
      id: 'animation-query',
      title: 'Animate the items of a list one by one',
      since: '4.2',
      stability: 'experimental',
      later: { stability: 'stable', since: '6.1' },
      category: 'components',
      what: 'Inside an animation, `query()` finds child elements and `stagger()` starts them shortly after each other. `animateChild()` runs the animations of child components.',
      why: 'A trigger could only animate its own element. To move a list or a whole page, you had to time each part yourself.',
      after: 'v4/animation-query.after',
      sources: [
        {
          title: 'Angular 4 API: query',
          url: 'https://v4.angular.io/api/animations/query',
          kind: 'docs',
        },
        {
          title: 'Angular 4 API: stagger',
          url: 'https://v4.angular.io/api/animations/stagger',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'http-client',
      title: 'HttpClient replaces Http',
      since: '4.3',
      stability: 'experimental',
      later: { stability: 'stable', since: '5' },
      category: 'http',
      what: 'The new client lives in `@angular/common/http`. It reads JSON for you, and you can give the type of the answer. It also reports upload progress and has its own testing tools.',
      why: 'With `Http`, every request needed the same `map()` call, and the result had no type. Almost every app used JSON, so it became the default.',
      before: 'v4/http-client.before',
      after: 'v4/http-client.after',
      sources: [httpGuide, changelog],
    },
    {
      id: 'interceptors',
      title: 'HTTP interceptors',
      since: '4.3',
      stability: 'experimental',
      later: { stability: 'stable', since: '5' },
      category: 'http',
      what: 'An interceptor sees every request before it is sent and every answer before your code gets it. It can add a login token, write a log or use a cache.',
      why: 'AngularJS had interceptors, but `Http` did not. Every service had to add the token itself, or go through a wrapper that you wrote.',
      after: 'v4/interceptors.after',
      sources: [
        httpGuide,
        {
          title: 'Angular 4 API: HttpInterceptor',
          url: 'https://v4.angular.io/api/common/http/HttpInterceptor',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'param-map',
      title: 'ParamMap reads URL parameters',
      since: '4',
      stability: 'stable',
      category: 'routing',
      what: '`paramMap` and `queryParamMap` have a `get()` method for one value and a `getAll()` method for a list.',
      why: 'A parameter can appear once or several times in a URL. The old object then gave you a string or an array, and you had to check which one it was.',
      before: 'v4/param-map.before',
      after: 'v4/param-map.after',
      sources: [
        {
          title: 'Angular 4 API: ParamMap',
          url: 'https://v4.angular.io/api/router/ParamMap',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'injection-token',
      title: 'Injection tokens with a type',
      since: '4',
      stability: 'stable',
      category: 'di',
      what: '`InjectionToken<string>` says what kind of value belongs to a token. `injector.get()` returns that type.',
      why: 'An `OpaqueToken` had no type, so the injector gave you `any` and mistakes stayed hidden until the app ran.',
      before: 'v4/injection-token.before',
      after: 'v4/injection-token.after',
      sources: [
        {
          title: 'Angular 4 API: InjectionToken',
          url: 'https://v4.angular.io/api/core/InjectionToken',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'compare-with',
      title: 'Select options that are objects',
      since: '4',
      stability: 'stable',
      category: 'forms',
      what: 'A `<select>` accepts a `compareWith` function that decides when two objects are the same.',
      why: 'Angular compared objects by identity. A user loaded in a second request was a different object, so the right option was not selected.',
      before: 'v4/compare-with.before',
      after: 'v4/compare-with.after',
      sources: [
        {
          title: 'Angular 4 API: SelectControlValueAccessor',
          url: 'https://v4.angular.io/api/forms/SelectControlValueAccessor',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'render-module',
      title: 'Render a page to HTML on the server',
      since: '4',
      stability: 'experimental',
      later: { stability: 'stable', since: '7.1' },
      category: 'rendering',
      what: '`renderModuleFactory()` runs your app on the server and returns one finished page as text.',
      why: 'Server rendering came from a separate project called Universal. Most of its code moved into Angular itself, so both now stay in step.',
      after: 'v4/render-module.after',
      sources: [
        {
          title: 'Angular 4 API: renderModuleFactory',
          url: 'https://v4.angular.io/api/platform-server/renderModuleFactory',
          kind: 'docs',
        },
        changelog,
      ],
    },
  ],
  smallApis: [
    {
      title: '`Renderer2`',
      detail: 'Changes the DOM without touching it directly. It replaces `Renderer`.',
      since: '4',
      stability: 'experimental',
    },
    {
      title: '`Meta`',
      detail: 'Adds, changes and removes `<meta>` tags.',
      since: '4',
      stability: 'experimental',
    },
    {
      title: '`NgComponentOutlet`',
      detail: 'Shows a component that is stored in a variable.',
      since: '4',
      stability: 'experimental',
    },
    {
      title: '`PLATFORM_ID` and `isPlatformBrowser()`',
      detail: 'Tell your code whether it runs in a browser or on a server.',
      since: '4',
      stability: 'experimental',
    },
    {
      title: '`email` validator',
      detail: 'Checks that the text looks like an email address.',
      since: '4',
      stability: 'experimental',
    },
    {
      title: '`RouteConfigLoadStart` and `RouteConfigLoadEnd`',
      detail: 'Tell you when the router starts and finishes loading a lazy module.',
      since: '4',
      stability: 'experimental',
    },
    {
      title: '`runGuardsAndResolvers`',
      detail: 'Chooses when guards and resolvers run again for the same route.',
      since: '4',
      stability: 'experimental',
    },
    {
      title: '`MissingTranslationStrategy`',
      detail: 'Chooses between an error, a warning or nothing when a translation is missing.',
      since: '4',
      stability: 'experimental',
    },
    {
      title: 'ES2015 builds of the Angular packages',
      detail: 'Modern JavaScript files that a build tool can pick instead of ES5.',
      since: '4',
      stability: 'experimental',
    },
    {
      title: '`AnimationBuilder`',
      detail: 'Starts an animation from your code instead of from a template.',
      since: '4.2',
      stability: 'experimental',
    },
    {
      title: '`min` and `max` validators for templates',
      detail: 'Limit a number in a form. They were taken out again in 4.3.',
      since: '4.2',
      stability: 'experimental',
    },
    {
      title: '`flush()`',
      detail: 'Finishes all waiting timers in a `fakeAsync` test.',
      since: '4.2',
      stability: 'experimental',
    },
    {
      title: '`GuardsCheckStart`, `ResolveStart` and their end events',
      detail: 'Show how long guards and resolvers take.',
      since: '4.3',
      stability: 'experimental',
    },
    {
      title: '`--build-optimizer` in CLI 1.3',
      detail: 'Removes more unused code. Angular 5 turned it on by default.',
      since: '4.3',
      stability: 'experimental',
    },
    {
      title: 'Server builds in CLI 1.3',
      detail: 'Builds an app that runs on a server.',
      since: '4.3',
      stability: 'experimental',
    },
  ],
  breakingChanges: [
    {
      title: 'TypeScript 2.1 or later',
      detail: 'Earlier versions are no longer supported.',
    },
    {
      title: 'Animations need a module',
      detail: 'The code still compiles without it, but nothing moves.',
      replacement: 'Install `@angular/animations` and import `BrowserAnimationsModule`.',
    },
    {
      title: 'Lifecycle hooks are interfaces',
      detail: '`class MyComponent extends OnInit` no longer compiles.',
      replacement: 'Write `implements OnInit`.',
    },
    {
      title: '`injector.get()` returns a real type',
      detail:
        'Code that counted on `any` can show new errors, for example with a fake service in a test.',
      replacement: 'Add a cast, such as `injector.get(Foo) as MockFoo`.',
    },
    {
      title: 'Old browsers need a `WeakMap` polyfill',
      detail: '`@angular/core` uses `WeakMap` from this version on.',
    },
  ],
  deprecations: [
    {
      title: '`<template>`',
      detail: 'Browsers have an element with the same name, and the two got mixed up.',
      replacement: 'Use `<ng-template>`.',
    },
    {
      title: '`OpaqueToken`',
      detail: 'It has no type.',
      replacement: 'Use `InjectionToken`.',
    },
    {
      title: '`Renderer`',
      detail: 'The new engine uses another renderer.',
      replacement: 'Use `Renderer2`.',
    },
    {
      title: 'Animation functions from `@angular/core`',
      detail: 'They moved with the rest of the animation code.',
      replacement: 'Import them from `@angular/animations`.',
    },
    {
      title: '`preserveQueryParams`',
      detail: 'It could only keep the query parameters, not merge them.',
      replacement: 'Use `queryParamsHandling`.',
    },
    {
      title: '`/deep/`, `>>>` and `::ng-deep`',
      detail: 'Browsers are removing this way to style the inside of another component.',
    },
  ],
  upgrade: {
    summary:
      '`ng update` did not exist yet, so you change the versions yourself. If you use animations, also install `@angular/animations`.',
    command:
      'npm install @angular/common@4 @angular/compiler@4 @angular/compiler-cli@4 @angular/core@4 @angular/forms@4 @angular/http@4 @angular/platform-browser@4 @angular/platform-browser-dynamic@4 @angular/router@4',
    guide: {
      title: 'Angular update guide, 2.0 to 4.0',
      url: 'https://angular.dev/update-guide?v=2.0-4.0',
      kind: 'docs',
    },
  },
  sources: [changelog, httpGuide, animationsGuide],
};
