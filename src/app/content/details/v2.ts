import { Source, VersionDetail } from '../models';

const architecture: Source = {
  title: 'Angular 2 guide: Architecture overview',
  url: 'https://v2.angular.io/docs/ts/latest/guide/architecture.html',
  kind: 'docs',
};
const upgradeGuide: Source = {
  title: 'Angular 2 guide: Upgrading from AngularJS',
  url: 'https://v2.angular.io/docs/ts/latest/guide/upgrade.html',
  kind: 'docs',
};
const scopes: Source = {
  title: 'AngularJS guide: Scopes',
  url: 'https://docs.angularjs.org/guide/scope',
  kind: 'docs',
};
const changelog: Source = {
  title: 'Angular 2.0.0 changelog',
  url: 'https://github.com/angular/angular/blob/2.0.0/CHANGELOG.md',
  kind: 'changelog',
};

export const v2: VersionDetail = {
  id: '2',
  background: [
    'An AngularJS template read its data from a `$scope` object, and a child scope inherited from its parent. In a large page, the value you saw could come from any level above.',
    'AngularJS found changes by comparing every watched expression with its previous value. If your code ran outside AngularJS, you had to call `$scope.$apply()` yourself or the page stayed out of date.',
    'Angular 2 did not extend that design. It is a separate framework with its own way to build components, inject services and detect changes. From here on, “AngularJS” means 1.x and “Angular” means everything after it.',
  ],
  features: [
    {
      id: 'components',
      title: 'Components replace controllers and scopes',
      since: '2',
      stability: 'stable',
      category: 'components',
      what: 'A component is a class with its own template. The template reads the properties of that class, so `$scope` is gone. Square brackets bind a property and round brackets listen to an event.',
      why: 'With controllers, the template, the logic and the scope were only loosely connected. A component keeps them together and isolated, which makes it easier to understand, test and reuse.',
      before: 'v2/components.before',
      after: 'v2/components.after',
      sources: [architecture, upgradeGuide],
    },
    {
      id: 'change-detection',
      title: 'Change detection without $apply',
      since: '2',
      stability: 'stable',
      category: 'reactivity',
      what: 'Angular runs your code inside a zone, which tells it when an event, timer or request has finished. Angular then updates the page by itself.',
      why: 'If you forgot `$scope.$apply()`, the page kept showing old data. Zones removed that step from your code.',
      before: 'v2/change-detection.before',
      after: 'v2/change-detection.after',
      sources: [upgradeGuide, scopes],
    },
    {
      id: 'dependency-injection',
      title: 'Dependency injection by type',
      since: '2',
      stability: 'stable',
      category: 'di',
      what: 'You ask for a service by its class in the constructor. Injectors form a tree that follows your components, so part of an app can have its own instance of a service.',
      why: 'AngularJS identified services by string and kept them all in one injector. Asking for a class lets the compiler and the editor check what you get.',
      before: 'v2/dependency-injection.before',
      after: 'v2/dependency-injection.after',
      sources: [
        {
          title: 'Angular 2 guide: Dependency injection',
          url: 'https://v2.angular.io/docs/ts/latest/guide/dependency-injection.html',
          kind: 'docs',
        },
        upgradeGuide,
      ],
    },
    {
      id: 'ngmodule',
      title: 'NgModules',
      since: '2',
      stability: 'stable',
      category: 'components',
      what: 'An `@NgModule` class lists the components that belong together, the modules they need and the services they provide. Every app has at least one, usually called `AppModule`.',
      why: 'The compiler needs to know which components a template may use, and a module answers that once for a whole group. NgModules arrived late, in release candidate 5.',
      before: 'v2/ngmodule.before',
      after: 'v2/ngmodule.after',
      sources: [
        {
          title: 'Angular 2 guide: NgModules',
          url: 'https://v2.angular.io/docs/ts/latest/guide/ngmodule.html',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'aot',
      title: 'Ahead-of-time compilation',
      since: '2',
      stability: 'stable',
      category: 'tooling',
      what: 'Templates can be compiled during the build by a tool called `ngc`, so the browser receives code that is ready to run. Compiling in the browser is still possible.',
      why: 'The compiler was roughly half of Angular itself. Leaving it out makes the download smaller and the first render faster, and template mistakes show up in the build instead of in front of users.',
      before: 'v2/aot.before',
      after: 'v2/aot.after',
      sources: [
        {
          title: 'Angular 2 cookbook: Ahead-of-time compilation',
          url: 'https://v2.angular.io/docs/ts/latest/cookbook/aot-compiler.html',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'http',
      title: 'An HTTP client based on observables',
      since: '2',
      stability: 'experimental',
      later: { stability: 'removed', since: '8' },
      category: 'http',
      what: 'The `Http` service in `@angular/http` sends requests and returns an observable instead of a promise. The `async` pipe can show the result in a template.',
      why: 'AngularJS returned a promise, which gives you one result and no way to cancel. An observable can be cancelled, repeated and combined with others. `HttpClient` later took its place.',
      before: 'v2/http.before',
      after: 'v2/http.after',
      sources: [
        {
          title: 'Angular 2 guide: HTTP client',
          url: 'https://v2.angular.io/docs/ts/latest/guide/server-communication.html',
          kind: 'docs',
        },
        {
          title: 'Angular 2 API: Http',
          url: 'https://v2.angular.io/docs/ts/latest/api/http/index/Http-class.html',
          kind: 'docs',
        },
        {
          title: 'Angular changelog archive',
          url: 'https://github.com/angular/angular/blob/main/CHANGELOG_ARCHIVE.md',
          kind: 'changelog',
        },
      ],
    },
    {
      id: 'animations',
      title: 'Animations',
      since: '2',
      stability: 'experimental',
      later: { stability: 'stable', since: '7.1' },
      category: 'components',
      what: 'You describe the states of an element and the transitions between them inside `@Component`. Angular runs the animation when the bound value changes.',
      why: 'It keeps the animation next to the rest of the component’s code, where it is easier to control. It builds on the Web Animations API, so it can run as smoothly as CSS.',
      after: 'v2/animations.after',
      sources: [
        {
          title: 'Angular 2 guide: Animations',
          url: 'https://v2.angular.io/docs/ts/latest/guide/animations.html',
          kind: 'docs',
        },
        {
          title: 'Angular 2 API: trigger',
          url: 'https://v2.angular.io/docs/ts/latest/api/core/index/trigger-function.html',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'testing',
      title: 'TestBed for component tests',
      since: '2',
      stability: 'experimental',
      later: { stability: 'stable', since: '2.1' },
      category: 'testing',
      what: '`TestBed` builds a small test module, creates a component in it and gives you a fixture. With the fixture you can update the component and read its HTML.',
      why: 'A component is a class and a template together. Testing the class alone can’t show that the template works.',
      after: 'v2/testing.after',
      sources: [
        {
          title: 'Angular 2 guide: Testing',
          url: 'https://v2.angular.io/docs/ts/latest/guide/testing.html',
          kind: 'docs',
        },
        {
          title: 'Angular 2 API: TestBed',
          url: 'https://v2.angular.io/docs/ts/latest/api/core/testing/index/TestBed-class.html',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'i18n',
      title: 'Translated templates',
      since: '2',
      stability: 'experimental',
      later: { stability: 'stable', since: '7.1' },
      category: 'templates',
      what: 'Mark text with the `i18n` attribute. The `ng-xi18n` tool collects it into a standard translation file, and the compiler puts the finished translation into the template.',
      why: 'Translators work with a file format their tools already know, and the text stays readable in your template.',
      before: 'v2/i18n.before',
      after: 'v2/i18n.after',
      sources: [
        {
          title: 'Angular 2 cookbook: Internationalization',
          url: 'https://v2.angular.io/docs/ts/latest/cookbook/i18n.html',
          kind: 'docs',
        },
        {
          title: 'Angular 2 API: TRANSLATIONS',
          url: 'https://v2.angular.io/docs/ts/latest/api/core/index/TRANSLATIONS-let.html',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'server-platform',
      title: 'Running on a server',
      since: '2',
      stability: 'experimental',
      later: { stability: 'stable', since: '7.1' },
      category: 'rendering',
      what: 'The `@angular/platform-server` package starts an Angular app in Node.js, without a browser.',
      why: 'A server can send the first view as ready HTML and CSS, so visitors see it almost at once. It also helps search engines read the page.',
      after: 'v2/server-platform.after',
      sources: [
        { title: 'Angular 2 features', url: 'https://v2.angular.io/features.html', kind: 'docs' },
        {
          title: 'Angular 2 API: platformServer',
          url: 'https://v2.angular.io/docs/ts/latest/api/platform-server/index/platformServer-let.html',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'web-workers',
      title: 'Running in a web worker',
      since: '2',
      stability: 'experimental',
      later: { stability: 'removed', since: '11' },
      category: 'rendering',
      what: 'The `@angular/platform-webworker` package runs your components in a web worker. The page itself only updates the DOM.',
      why: 'Slow code in a worker can’t freeze the page. The package never became stable: it was deprecated in version 8 and removed in version 11.',
      before: 'v2/web-workers.before',
      after: 'v2/web-workers.after',
      sources: [
        {
          title: 'Angular 2 API: WorkerAppModule',
          url: 'https://v2.angular.io/docs/ts/latest/api/platform-webworker/index/WorkerAppModule-class.html',
          kind: 'docs',
        },
        {
          title: 'Angular changelog archive',
          url: 'https://github.com/angular/angular/blob/main/CHANGELOG_ARCHIVE.md',
          kind: 'changelog',
        },
      ],
    },
  ],
  smallApis: [
    {
      title: '`NgZone`',
      detail: 'Runs slow work outside Angular, so that it doesn’t trigger updates.',
      since: '2',
      stability: 'experimental',
    },
    {
      title: '`Renderer`',
      detail: 'Changes the DOM without touching it directly.',
      since: '2',
      stability: 'experimental',
    },
    {
      title: '`APP_INITIALIZER`',
      detail: 'Runs your function while the app starts.',
      since: '2',
      stability: 'experimental',
    },
    {
      title: '`Title`',
      detail: 'Reads and sets the title of the page.',
      since: '2',
      stability: 'experimental',
    },
    {
      title: '`NgTemplateOutlet`',
      detail: 'Shows a template that is stored in a variable.',
      since: '2',
      stability: 'experimental',
    },
    {
      title: '`NgPlural`, `i18nPlural` and `i18nSelect`',
      detail: 'Choose text by number or by value.',
      since: '2',
      stability: 'experimental',
    },
    {
      title: '`HammerGestureConfig`',
      detail: 'Sets up touch gestures from the Hammer.js library.',
      since: '2',
      stability: 'experimental',
    },
    {
      title: '`SystemJsNgModuleLoader`',
      detail: 'Loads a module when a lazy route opens.',
      since: '2',
      stability: 'experimental',
    },
    {
      title: '`enableDebugTools()`',
      detail: 'Adds a change detection profiler to the browser console.',
      since: '2',
      stability: 'experimental',
    },
    {
      title: '`forwardRef()`',
      detail: 'Refers to a class before it is defined.',
      since: '2',
      stability: 'experimental',
    },
    {
      title: '`createPlatform()` and related functions',
      detail: 'Start and stop the platform that apps run on.',
      since: '2',
      stability: 'experimental',
    },
    {
      title: '`Testability`',
      detail: 'Tells end-to-end test tools when the app has finished its work.',
      since: '2',
      stability: 'experimental',
    },
  ],
  breakingChanges: [
    {
      title: 'AngularJS code does not run in Angular 2',
      detail:
        'Controllers and `$scope` have no direct equivalent, so every part of an app has to be ported.',
      replacement: 'Use `UpgradeModule` to run both frameworks together while you port.',
    },
  ],
  deprecations: [],
  upgrade: {
    summary:
      'There is no update command, because this is a different framework. `UpgradeModule` runs AngularJS and Angular side by side in one app, so you can move one component or service at a time.',
    guide: upgradeGuide,
  },
  sources: [changelog, architecture, upgradeGuide],
};
