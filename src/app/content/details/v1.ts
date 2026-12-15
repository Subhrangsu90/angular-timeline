import { Source, VersionDetail } from '../models';

const changelog: Source = {
  title: 'AngularJS changelog',
  url: 'https://github.com/angular/angular.js/blob/master/CHANGELOG.md',
  kind: 'changelog',
};
const migration: Source = {
  title: 'AngularJS guide: Migrating to a newer version',
  url: 'https://docs.angularjs.org/guide/migration',
  kind: 'docs',
};
const dataBinding: Source = {
  title: 'AngularJS guide: Data binding',
  url: 'https://docs.angularjs.org/guide/databinding',
  kind: 'docs',
};

export const v1: VersionDetail = {
  id: '1',
  background: [
    'Web pages were becoming apps, but the browser only offered low-level tools. With a library such as jQuery you found an element, read its value and wrote the result into another element.',
    'Template libraries helped in one direction only. They merged data into HTML once. After that, your own code had to keep the page and the data in step.',
    'AngularJS 1.0 came out in June 2012. This page covers the whole 1.x series, up to 1.8 in 2020.',
  ],
  highlights: ['two-way-binding', 'directives', 'dependency-injection'],
  features: [
    {
      id: 'two-way-binding',
      title: 'Two-way data binding',
      since: '1.0',
      stability: 'stable',
      category: 'templates',
      what: 'The `ng-model` directive connects an input to a value. If the user types, the value changes. If your code changes the value, the input changes. Text in double curly braces follows along.',
      why: 'The data becomes the single source of truth, and the page is a picture of it. The code that copied values back and forth is no longer needed.',
      before: 'v1/two-way-binding.before',
      after: 'v1/two-way-binding.after',
      sources: [dataBinding, changelog],
    },
    {
      id: 'directives',
      title: 'Directives add new HTML',
      since: '1.0',
      stability: 'stable',
      category: 'components',
      what: 'A directive gives behaviour to an element or attribute. Some are built in, such as `ng-repeat` and `ng-class`, and you can write your own tags.',
      why: 'You can read in the HTML what the page does. With jQuery, the behaviour was attached from somewhere else, so the HTML alone told you very little.',
      before: 'v1/directives.before',
      after: 'v1/directives.after',
      sources: [
        {
          title: 'AngularJS guide: Creating custom directives',
          url: 'https://docs.angularjs.org/guide/directive',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'dependency-injection',
      title: 'Dependency injection',
      since: '1.0',
      stability: 'stable',
      category: 'di',
      what: 'Controllers and services list the names of the things they need. AngularJS creates those things and passes them in.',
      why: 'Code that creates its own helpers is hard to test. When helpers are passed in, a test can pass in a simple fake instead of a real server.',
      before: 'v1/dependency-injection.before',
      after: 'v1/dependency-injection.after',
      sources: [
        {
          title: 'AngularJS guide: Dependency injection',
          url: 'https://docs.angularjs.org/guide/di',
          kind: 'docs',
        },
        {
          title: 'AngularJS guide: Unit testing',
          url: 'https://docs.angularjs.org/guide/unit-testing',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'controller-as',
      title: 'Controllers get a name in the template',
      since: '1.1',
      stability: 'experimental',
      later: { stability: 'stable', since: '1.2' },
      category: 'templates',
      what: 'With `ng-controller="CartCtrl as cart"`, the template reads `cart.total` instead of only `total`.',
      why: 'Nested controllers inherit each other’s values through `$scope`, so a bare name could come from any of them. A name in front shows where a value lives. It came in 1.1.5, and all 1.1 releases were marked unstable.',
      before: 'v1/controller-as.before',
      after: 'v1/controller-as.after',
      sources: [
        changelog,
        {
          title: 'AngularJS API: ngController',
          url: 'https://docs.angularjs.org/api/ng/directive/ngController',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'animations',
      title: 'Animations with CSS classes',
      since: '1.2',
      stability: 'stable',
      category: 'components',
      what: 'The `ngAnimate` module adds and removes CSS classes when an element enters, leaves or moves. You write the transition in CSS, or in JavaScript if you prefer.',
      why: 'When a list item is removed, it should fade out first and disappear afterwards. AngularJS now waits for you. A first design was tried in 1.1.4, and 1.2 rewrote it completely.',
      before: 'v1/animations.before',
      after: 'v1/animations.after',
      sources: [
        {
          title: 'AngularJS guide: Animations',
          url: 'https://docs.angularjs.org/guide/animations',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'one-time-binding',
      title: 'One-time binding',
      since: '1.3',
      stability: 'stable',
      category: 'reactivity',
      what: 'Put `::` in front of an expression, and AngularJS stops watching it as soon as it has a value.',
      why: 'AngularJS compares every watched value again and again to find changes. A long list that never changes made the page slow for no reason.',
      before: 'v1/one-time-binding.before',
      after: 'v1/one-time-binding.after',
      sources: [
        {
          title: 'AngularJS guide: Expressions',
          url: 'https://docs.angularjs.org/guide/expression',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'model-options',
      title: 'Choose when an input updates',
      since: '1.3',
      stability: 'stable',
      category: 'forms',
      what: 'The `ng-model-options` directive can wait until the user stops typing, or until the user leaves the field.',
      why: 'By default, every key press updates the data, so a search could run ten times for one word. Angular brought the same idea back in version 5.',
      before: 'v1/model-options.before',
      after: 'v1/model-options.after',
      sources: [
        {
          title: 'AngularJS API: ngModelOptions',
          url: 'https://docs.angularjs.org/api/ng/directive/ngModelOptions',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'messages',
      title: 'Error messages without long conditions',
      since: '1.3',
      stability: 'stable',
      category: 'forms',
      what: 'The `ngMessages` module shows one message from a list of possible errors. The order in the HTML decides which error comes first.',
      why: 'An empty email field can break two rules at once. To show only one message, each condition had to exclude the others by hand.',
      before: 'v1/messages.before',
      after: 'v1/messages.after',
      sources: [
        {
          title: 'AngularJS API: ngMessages',
          url: 'https://docs.angularjs.org/api/ngMessages',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'component-method',
      title: 'The component() method',
      since: '1.5',
      stability: 'stable',
      category: 'components',
      what: 'The `.component()` method registers a directive that always has a template, its own scope and the name `$ctrl`. The new `<` binding passes data down, but not back up.',
      why: 'It needs less setup than a directive, and it is built like a component in Angular 2. That makes a later move to Angular easier.',
      before: 'v1/component.before',
      after: 'v1/component.after',
      sources: [
        {
          title: 'AngularJS guide: Understanding components',
          url: 'https://docs.angularjs.org/guide/component',
          kind: 'docs',
        },
        changelog,
      ],
    },
  ],
  smallApis: [
    {
      title: '`ng-if`',
      detail: 'Removes an element from the page instead of hiding it.',
      since: '1.1',
      stability: 'experimental',
    },
    {
      title: '`track by` in `ng-repeat`',
      detail: 'Tells AngularJS how to recognise an item, so it can keep its element.',
      since: '1.1',
      stability: 'experimental',
    },
    {
      title: '`ng-keydown`, `ng-keyup` and `ng-keypress`',
      detail: 'Run an expression when a key is used.',
      since: '1.1',
      stability: 'experimental',
    },
    {
      title: '`ng-attr-`',
      detail: 'Binds attributes that the browser would reject with curly braces in them.',
      since: '1.1',
      stability: 'experimental',
    },
    {
      title: '`$watchCollection()`',
      detail: 'Watches the items of a list without comparing every item deeply.',
      since: '1.1',
      stability: 'experimental',
    },
    {
      title: '`$http` interceptors',
      detail: 'Change every request or response in one place.',
      since: '1.1',
      stability: 'experimental',
    },
    {
      title: '`ngTouch`',
      detail: 'Adds fast taps and swipes. It was first called `ngMobile`.',
      since: '1.1',
      stability: 'experimental',
    },
  ],
  breakingChanges: [
    {
      title: '1.2 moved routing to its own file',
      detail: 'Apps that use `$route` stopped working until they loaded one more script.',
      replacement: 'Add `angular-route.js` and the `ngRoute` module.',
    },
    {
      title: '1.3 dropped Internet Explorer 8',
      detail: 'Version 1.2 was the last one that worked there.',
    },
    {
      title: '1.6 removed `success()` and `error()` from `$http`',
      detail: 'These two callbacks did not work like the rest of a promise.',
      replacement: 'Use `then()` and `catch()`.',
    },
    {
      title: '1.6 changed links that use a hash',
      detail:
        'The default prefix became `!`, so `#/home` turned into `#!/home` and old links stopped matching.',
      replacement: 'Set the prefix back to an empty string with `$locationProvider.hashPrefix()`.',
    },
    {
      title: '1.6 removed the expression sandbox',
      detail:
        'The sandbox tried to limit what a template expression could reach. People relied on it for security, which it never gave them.',
      replacement: 'Never build a template from text that a user typed.',
    },
  ],
  deprecations: [
    {
      title: 'All of AngularJS',
      detail:
        'Support ended in January 2022. The code and documentation stay online, but the Angular team no longer fixes bugs or security problems.',
      replacement: 'Move to Angular.',
    },
  ],
  upgrade: {
    summary:
      'Inside 1.x, move up one minor version at a time, because these releases contain breaking changes. To leave AngularJS, run it side by side with Angular through `UpgradeModule` and move one part at a time.',
    command: 'npm install angular@1.8',
    guide: migration,
  },
  sources: [
    changelog,
    migration,
    dataBinding,
    {
      title: 'AngularJS support status',
      url: 'https://docs.angularjs.org/misc/version-support-status',
      kind: 'docs',
    },
  ],
};
