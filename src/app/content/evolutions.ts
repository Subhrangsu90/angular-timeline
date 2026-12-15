import type { Evolution, TopicId } from './models';

/**
 * The steps of each topic page. The pages don't load this file: `scripts/content-index.mjs` joins
 * each step with its feature and code, and writes one small file per topic. It stops the build if a
 * step points to a feature that doesn't exist.
 *
 * Every fact here must also be on the version page, because that is where the sources are.
 */
export const evolutions: Readonly<Record<TopicId, Evolution>> = {
  components: {
    steps: [
      {
        feature: '2/ngmodule',
        title: 'Every component needs a module',
        text: 'You add each component to the `declarations` of an NgModule. The module decides which other components a template can use, so you always need two classes to understand one.',
      },
      {
        feature: '14/standalone',
        title: 'A component can stand alone',
        text: 'With `standalone: true`, a component lists what its template uses in its own `imports`. The second class is not needed any more. It is a preview, and it works together with the old modules.',
      },
      {
        feature: '15/no-modules',
        title: 'A whole app without modules',
        text: 'Standalone components are stable, and so is everything you need to start an app with them. Functions such as `provideRouter()` take the place of the modules in `AppModule`.',
      },
      {
        feature: '19/standalone-default',
        title: 'Standalone is the normal way',
        text: 'The extra line `standalone: true` is gone. Now only a component that still belongs to a module needs a note: `standalone: false`.',
      },
    ],
    today:
      'Write components without an NgModule, and list what the template uses in `imports`. Old modules still work. The command `ng generate @angular/core:standalone` helps you to leave them step by step.',
  },

  forms: {
    steps: [
      {
        feature: '2/forms',
        title: 'Two kinds of forms',
        text: 'You build a form in the template with `[(ngModel)]`, or in the class with `FormGroup`. Both work well, but the value of a `FormGroup` is `any`. TypeScript can’t tell you that you wrote a field name wrong.',
      },
      {
        feature: '14/typed-forms',
        title: 'Reactive forms know their types',
        text: 'Angular now takes the types from the fields that you give to the form. A wrong name is an error in your editor, and no longer a bug in the running app. But the form still keeps its own copy of your data.',
      },
      {
        feature: '21/signal-forms',
        title: 'A form around your own data',
        text: 'With Signal Forms, your data stays in your own signal. `form()` makes a field for each value in it, so there is no second copy to keep in step. This first version is an experiment.',
      },
      {
        feature: '22/signal-forms',
        title: 'Signal Forms are stable',
        text: 'The idea is the same, but the API now follows the normal rules for changes. You can use it in a real app.',
      },
    ],
    today:
      'Use Signal Forms for a new form. Reactive and template-driven forms still work. If you want to move a big form slowly, `compatForm()` can keep an old `FormGroup` inside a signal form.',
  },

  templates: {
    steps: [
      {
        feature: '2/structural-directives',
        title: 'Directives with a star',
        text: '`*ngIf` and `*ngFor` are directives that you put on an element. They replace `ng-if` and `ng-repeat`. The star hides a `<template>` that Angular puts around the element.',
      },
      {
        feature: '4/ng-if-else',
        title: 'An else, but far away',
        text: 'Before, you needed a second `*ngIf` with the opposite condition. Now `*ngIf` can name another part with `else`. But that part sits in its own `<ng-template>`, sometimes far from the condition.',
      },
      {
        feature: '17/control-flow',
        title: 'Blocks in the template itself',
        text: '`@if`, `@for` and `@switch` are part of the template language, so you import nothing. The `@else` stands next to its `@if`. `@for` needs a `track` expression, so nobody forgets it any more.',
      },
      {
        feature: '18/control-flow',
        title: 'The blocks are stable',
        text: 'The team improved the blocks with the feedback from version 17. The command `ng generate @angular/core:control-flow` changes your old templates for you.',
      },
      {
        version: '20',
        section: 'deprecations',
        title: 'The old directives are deprecated',
        text: '`*ngIf`, `*ngFor` and `*ngSwitch` still work, but you should no longer use them in new code. In version 21, `ng update` even changes your templates on its own.',
      },
    ],
    today:
      'Use `@if`, `@for` and `@switch`. If your app still has the old directives, update it to version 21 or run `ng generate @angular/core:control-flow`.',
  },

  'change-detection': {
    steps: [
      {
        feature: '2/change-detection',
        title: 'Zone.js notices everything',
        text: 'Zone.js watches each event, timer and request. After each one, Angular checks the page, so you can’t forget `$scope.$apply()` any more. The price is that Angular also checks when nothing has changed.',
      },
      {
        feature: '18/zoneless',
        title: 'The first experiment without Zone.js',
        text: 'Signals know which template reads them, so they can tell Angular what to check. With them, an app can leave out Zone.js. It is smaller, and its errors are easier to read.',
      },
      {
        feature: '20/zoneless',
        title: 'A new name, and then stable',
        text: 'The name of the function loses the word “experimental”. In 20.0 it is a preview. In the time before it became stable in 20.2, Angular got better at error reports and server rendering without Zone.js.',
      },
      {
        feature: '21/zoneless',
        title: 'New apps have no Zone.js',
        text: 'You set up nothing, and Zone.js is not even installed. An older app can keep it: `ng update` adds `provideZoneChangeDetection()` for you.',
      },
      {
        feature: '22/on-push',
        title: 'Check only what can have changed',
        text: 'A component that doesn’t choose a strategy now uses `OnPush`. Angular skips it until an input, an event or a signal says that something is new. The old behaviour has the name `Eager`.',
      },
    ],
    today:
      'A new app needs no settings. Keep the values that your templates show in signals, and Angular knows by itself what to check.',
  },

  state: {
    steps: [
      {
        version: '2',
        code: 'v2/http.after',
        title: 'Observables carry the data',
        text: 'Data that changes over time comes as an RxJS observable, for example from the `Http` service. The `async` pipe shows it in the template. To combine values, you need RxJS operators.',
      },
      {
        feature: '16/signals',
        title: 'A value that Angular can follow',
        text: 'A signal always has a value, and you read it like a function. If a template reads it, Angular knows which component to check. With `computed()`, you make new values from other signals, without any subscription.',
      },
      {
        feature: '17/signals',
        title: 'The core is stable',
        text: '`signal()` and `computed()` are no longer a preview. `mutate()` is removed: you now always store a new value, so Angular sees every change.',
      },
      {
        feature: '19/linked-signal',
        title: 'A value that starts again',
        text: '`computed()` can’t be changed by hand, and a normal signal doesn’t follow others. `linkedSignal()` does both. Before, you needed an `effect()` to reset a value.',
      },
      {
        feature: '19/resource',
        title: 'Signals that load data',
        text: 'Until now, signals only worked with values that were already there. `resource()` loads data when a signal changes, and tells you if it is loading or if something went wrong.',
      },
      {
        feature: '20/stable-signals',
        title: 'The whole toolkit is stable',
        text: '`effect()`, `linkedSignal()` and the functions that connect signals with RxJS leave the preview. Only loading data is still an experiment.',
      },
      {
        feature: '22/async-signals',
        title: 'Loading data is stable too',
        text: '`resource()`, `rxResource()` and `httpResource()` now follow the normal rules for changes. You can keep all the state of an app in signals.',
      },
    ],
    today:
      'Keep a value in `signal()`, and make other values from it with `computed()`. Use `linkedSignal()` if the user can change such a value, and `resource()` if it comes from a server. `toSignal()` and `toObservable()` connect signals with RxJS code.',
  },

  http: {
    steps: [
      {
        feature: '2/http',
        title: 'The first Http service',
        text: 'A request gives you an observable instead of a promise, so you can cancel it or combine it with others. But you must read the JSON yourself each time, and the result has no type.',
      },
      {
        feature: '4/http-client',
        title: 'HttpClient does the routine work',
        text: 'The new client reads the JSON for you, and you can say which type the answer has. In the same release, interceptors came back from AngularJS. They see every request, for example to add a login token.',
      },
      {
        feature: '15/functional-interceptors',
        title: 'Functions take over the set-up',
        text: '`provideHttpClient()` takes the place of `HttpClientModule`. An interceptor can be a short function, where before it was a class with a long entry in `providers`.',
      },
      {
        feature: '19/http-resource',
        title: 'A request as a signal',
        text: '`httpResource()` gives you the answer, the loading state and the error as signals. If a signal in the address changes, it asks again. It still uses `HttpClient`, so your interceptors work.',
      },
      {
        feature: '21/http-default',
        title: 'No set-up at all',
        text: '`HttpClient` is there in every app. You need `provideHttpClient()` only if you want to add something, such as an interceptor.',
      },
      {
        feature: '22/defaults',
        title: 'Fetch is the default',
        text: '`HttpClient` now uses the browser’s Fetch API, which you had to turn on with `withFetch()` before. `httpResource()` becomes stable in the same version.',
      },
    ],
    today:
      'Use `httpResource()` to load data for a page, and `HttpClient` to send changes to the server. Add `provideHttpClient()` only if you need interceptors or other options.',
  },

  services: {
    steps: [
      {
        version: '2',
        code: 'v6/provided-in.before',
        title: 'The module lists every service',
        text: 'You ask for a service by its class, but first you add it to `providers`. The module points to the service, so the service stays in the download even if nothing uses it.',
      },
      {
        feature: '6/provided-in',
        title: 'The service says where it belongs',
        text: "With `providedIn: 'root'`, the direction is the other way round. You don’t touch a module any more, and the build leaves out a service that nobody asks for.",
      },
      {
        feature: '14/inject',
        title: 'Ask without a constructor',
        text: '`inject()` now also works in components and directives. You write one line in the class, and a class that extends another one no longer passes services on to it.',
      },
      {
        feature: '22/service',
        title: 'One short decorator',
        text: '`@Service()` is the short form of the most common case. It works with `inject()`, but not with constructor parameters.',
      },
    ],
    today:
      'Write `@Service()` above the class and get the service with `inject()`. Keep `@Injectable()` if you need constructor parameters. For a big service that few people need, `injectAsync()` loads it on demand.',
  },

  rendering: {
    steps: [
      {
        feature: '2/server-platform',
        title: 'The first page from a server',
        text: 'Angular can run in Node.js and send a finished page, so people see something almost at once. But the browser then builds the same page a second time, and it can flicker.',
      },
      {
        feature: '16/hydration',
        title: 'The browser keeps the page',
        text: 'With hydration, Angular uses the HTML from the server and connects your components to it. Nothing is built twice. But all the code of the page still loads at the start.',
      },
      {
        feature: '17/defer',
        title: 'Parts that load later',
        text: 'The code for a `@defer` block loads only when it is needed, for example when the user scrolls to it. But the server can send only the placeholder of such a block.',
      },
      {
        feature: '19/incremental-hydration',
        title: 'The two ideas together',
        text: 'With `hydrate` in a `@defer` block, the server sends the finished content, and the browser loads the code for it later. People see the full page, and it needs less JavaScript at the start.',
      },
      {
        feature: '22/defaults',
        title: 'Nothing to turn on',
        text: '`provideClientHydration()` now includes incremental hydration. Before, every app had to add `withIncrementalHydration()`.',
      },
    ],
    today:
      'Use `provideClientHydration()` in an app that is rendered on a server. Then put the parts that can wait into `@defer` blocks with a `hydrate` trigger.',
  },

  compiler: {
    steps: [
      {
        feature: '2/aot',
        title: 'Compile before the browser does',
        text: 'Angular can compile the templates in the browser, or before that with a tool called `ngc`. The second way makes the app smaller and faster, but it needs its own set-up.',
      },
      {
        feature: '4/view-engine',
        title: 'View Engine writes less code',
        text: 'Angular 2 wrote a full class for every template, so big apps became big downloads. View Engine writes only a short description of each template. You change nothing in your app.',
      },
      {
        feature: '8/ivy-preview',
        title: 'Ivy, ready to try',
        text: 'Ivy is a new compiler and a new way to draw components. The team asked people to test it with real apps before it became the default.',
      },
      {
        feature: '9/ivy',
        title: 'Ivy for every app',
        text: 'Everything about a component is now inside the component itself, with no second file. That makes builds faster. Ivy is also fast enough for daily work, so `ng serve` compiles ahead of time too.',
      },
      {
        feature: '12/library-format',
        title: 'Libraries follow',
        text: 'Most libraries on npm still used View Engine, and the CLI had to convert them in every app. With the “partial” format, a library can use Ivy and also work with later versions of Angular.',
      },
      {
        feature: '13/package-format',
        title: 'View Engine is gone',
        text: 'All apps and libraries use Ivy. Angular’s own packages no longer contain files for View Engine, so there is nothing to convert after an installation.',
      },
    ],
    today:
      'There is nothing to choose. Ivy compiles every app and every library, both with `ng serve` and with `ng build`.',
  },

  ai: {
    steps: [
      {
        feature: '20/mcp-server',
        title: 'Your AI tool can ask the CLI',
        text: '`ng mcp` starts a server that the AI tool in your editor can call. It can search the Angular docs, read the best practices and list your projects, so it no longer depends on what it once learned about older Angular. The server starts as an experiment.',
      },
      {
        feature: '20/ai-config',
        title: 'Rules in the app itself',
        text: 'Since 20.2, `ng new` asks which AI tool you use and adds a file with the Angular best practices for it. `ng generate ai-config` adds the same file to an app that you already have, so the tool knows the rules even without the server.',
      },
      {
        version: '21',
        section: 'small-apis',
        title: 'Tools that do the work',
        text: 'The server gets tools that act in your project. `ai_tutor` teaches you Angular step by step in your own code, and since 21.1 your AI tool can build, start and test the app. All of them are still experiments.',
      },
      {
        feature: '22/webmcp',
        title: 'Tools for agents in the browser',
        text: 'So far, the tools helped the AI tool in your editor. WebMCP turns this around: your app lists actions, such as reading a cart or sending a form, that an AI agent in the browser may call directly. The proposed standard behind it still changes, and so does this API.',
      },
    ],
    today:
      'Add the MCP server to your AI tool with `npx -y @angular/cli mcp`, so it reads the docs and best practices of your version and can build and test your app. It is stable since 22. Keep the file from `ng generate ai-config` too, for tools without MCP. Use WebMCP only to try it out while the proposal still changes.',
  },
};
