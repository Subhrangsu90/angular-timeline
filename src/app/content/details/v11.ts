import { Source, VersionDetail } from '../models';

const changelog: Source = {
  title: 'Angular changelog archive, 11.x',
  url: 'https://github.com/angular/angular/blob/main/CHANGELOG_ARCHIVE.md',
  kind: 'changelog',
};
const cliRelease: Source = {
  title: 'Angular CLI 11.0.0 release notes',
  url: 'https://github.com/angular/angular-cli/releases/tag/v11.0.0',
  kind: 'changelog',
};
const cliRelease111: Source = {
  title: 'Angular CLI 11.1.0 release notes',
  url: 'https://github.com/angular/angular-cli/releases/tag/v11.1.0',
  kind: 'changelog',
};
const updating: Source = {
  title: 'Angular 11 guide: Updating to version 11',
  url: 'https://v11.angular.io/guide/updating-to-version-11',
  kind: 'docs',
};
const roadmap: Source = {
  title: 'Angular 11 guide: Roadmap',
  url: 'https://v11.angular.io/guide/roadmap',
  kind: 'docs',
};
const workspace: Source = {
  title: 'Angular 11 guide: Optimisation settings',
  url: 'https://v11.angular.io/guide/workspace-config#optimization-configuration',
  kind: 'docs',
};

export const v11: VersionDetail = {
  id: '11',
  background: [
    'A page often waited for files that it needed before it could show anything, such as fonts and styles.',
    'In development, every change reloaded the whole page. If you were working on the third step of a form, you had to fill in the first two again.',
    'Ivy was the default for apps, but libraries on npm and the help in your editor still used View Engine.',
  ],
  highlights: ['hmr', 'font-inlining', 'language-service'],
  features: [
    {
      id: 'font-inlining',
      title: 'Google Fonts load faster',
      since: '11',
      stability: 'stable',
      category: 'rendering',
      what: 'The production build downloads the small stylesheet from Google Fonts and writes it into `index.html`. You change nothing, but the build needs the internet.',
      why: 'The browser used to wait for that stylesheet before it showed the page. Now that wait is gone.',
      before: 'v11/font-inlining.before',
      after: 'v11/font-inlining.after',
      sources: [workspace, cliRelease],
    },
    {
      id: 'hmr',
      title: 'Changes without a page reload',
      since: '11',
      stability: 'stable',
      category: 'tooling',
      what: 'With `ng serve --hmr`, the CLI replaces only the changed code in the running page. This is called hot module replacement.',
      why: 'The option existed, but you had to write extra code in `main.ts` to use it. Now it works on its own.',
      after: 'v11/hmr.after',
      sources: [
        cliRelease,
        {
          title: 'Angular CLI 11 reference: ng serve',
          url: 'https://v11.angular.io/cli/serve',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'resolver',
      title: 'Create a resolver from the CLI',
      since: '11',
      stability: 'stable',
      category: 'routing',
      what: '`ng generate resolver` creates a class that loads data before a page opens.',
      why: 'The CLI could already create guards and services. Resolvers were missing, so you wrote the class by hand.',
      after: 'v11/resolver.after',
      sources: [
        {
          title: 'Angular CLI 11 reference: ng generate resolver',
          url: 'https://v11.angular.io/cli/generate#resolver',
          kind: 'docs',
        },
        cliRelease,
      ],
    },
    {
      id: 'sw-unrecoverable',
      title: 'Notice a broken saved version',
      since: '11',
      stability: 'stable',
      category: 'tooling',
      what: '`SwUpdate.unrecoverable` tells you when the service worker can no longer run the version it saved. Reloading the page fixes it.',
      why: 'A browser can delete some of the saved files. If the server has a newer version by then, the missing files are gone, and the app stopped working without a message.',
      after: 'v11/sw-unrecoverable.after',
      sources: [
        {
          title: 'Angular 11 guide: Service worker communication',
          url: 'https://v11.angular.io/guide/service-worker-communications',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'webpack-5',
      title: 'Try Webpack 5',
      since: '11',
      stability: 'preview',
      later: { stability: 'stable', since: '12' },
      category: 'tooling',
      what: 'The CLI can build your app with Webpack 5. To try it, you need Yarn and this setting in `package.json`.',
      why: 'Webpack is the tool that joins your files. Version 5 promised faster builds and smaller apps, but many projects had to test it first.',
      after: 'v11/webpack-5.after',
      sources: [
        roadmap,
        {
          title: 'Angular update guide, 10.2 to 11.0',
          url: 'https://angular.dev/update-guide?v=10.2-11.0',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'critical-css',
      title: 'The most important styles come first',
      since: '11.1',
      stability: 'stable',
      category: 'rendering',
      what: 'With `inlineCritical` in `angular.json`, the build writes the styles for the start of the page into `index.html` and loads the rest later. It was off at first, and version 12 turned it on.',
      why: 'The browser shows nothing until it has all the styles. With the important ones inside the HTML, the page appears sooner.',
      after: 'v11/critical-css.after',
      sources: [workspace, cliRelease111],
    },
    {
      id: 'trusted-types',
      title: 'Protection with Trusted Types',
      since: '11.1',
      stability: 'stable',
      category: 'rendering',
      what: 'Angular works with Trusted Types, a browser feature that blocks plain text in dangerous places such as `innerHTML`. You turn it on with a header from your server.',
      why: 'It is a second line of defence against attacks that put foreign code into your page. Angular cleans values itself, but other scripts on the page might not.',
      after: 'v11/trusted-types.after',
      sources: [
        {
          title: 'Angular 11 guide: Enforcing Trusted Types',
          url: 'https://v11.angular.io/guide/security#enforcing-trusted-types',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'partial-compilation',
      title: 'Ivy for libraries',
      since: '11.1',
      stability: 'preview',
      later: { stability: 'stable', since: '12' },
      category: 'tooling',
      what: 'With `compilationMode` in `tsconfig.json`, a library can be compiled “partially”. The app that uses it does the last step in its own build.',
      why: 'Finished Ivy code works only with the Angular version that made it, so libraries stayed with View Engine. Partly finished code also works with later versions.',
      after: 'v11/partial-compilation.after',
      sources: [changelog, roadmap],
    },
    {
      id: 'language-service',
      title: 'Better help in your editor',
      since: '11.1',
      stability: 'preview',
      later: { stability: 'stable', since: '12' },
      category: 'tooling',
      what: 'The Angular extension for VS Code got a new version that uses Ivy. You turn it on in the settings. It completes code in templates and finds where something is used.',
      why: 'The editor still used View Engine, so it could show other errors than the build did.',
      after: 'v11/language-service.after',
      sources: [
        {
          title: 'Angular extension for VS Code: changelog, 11.1.0',
          url: 'https://github.com/angular/vscode-ng-language-service/blob/main/CHANGELOG.md',
          kind: 'changelog',
        },
        roadmap,
      ],
    },
    {
      id: 'tailwind',
      title: 'Tailwind CSS without extra setup',
      since: '11.2',
      stability: 'stable',
      category: 'tooling',
      what: 'If your project has the `tailwindcss` package and a `tailwind.config.js` file, the CLI uses them.',
      why: 'Before, you needed a package from someone else to change the build.',
      after: 'v11/tailwind.after',
      sources: [
        {
          title: 'Angular CLI 11.2.0 release notes',
          url: 'https://github.com/angular/angular-cli/releases/tag/v11.2.0',
          kind: 'changelog',
        },
      ],
    },
  ],
  smallApis: [],
  breakingChanges: [
    {
      title: 'TypeScript 4.0',
      detail: 'TypeScript 3.9 is no longer supported.',
    },
    {
      title: 'No more Internet Explorer 9, 10 and Mobile',
      detail: 'Internet Explorer 11 still works.',
    },
    {
      title: '`@angular/platform-webworker` is removed',
      detail: 'Running a whole app in a worker stayed an experiment.',
      replacement: 'Move only the slow code into a worker.',
    },
    {
      title: 'Links inside empty routes work differently',
      detail: 'The default of `relativeLinkResolution` changed and now gives the right address.',
      replacement: '`ng update` keeps the old behaviour in your app.',
    },
    {
      title: '`ViewEncapsulation.Native` is removed',
      detail: 'It used an old version of Shadow DOM.',
      replacement: 'Use `ViewEncapsulation.ShadowDom`. `ng update` does this for you.',
    },
    {
      title: '`preserveQueryParams` is removed',
      detail: 'It was deprecated in version 4.',
      replacement: 'Use `queryParamsHandling="preserve"`.',
    },
    {
      title: 'Pipes are stricter',
      detail: 'The `date`, number and text pipes now say which types they accept.',
      replacement: 'Fix the types that the build shows.',
    },
  ],
  deprecations: [
    {
      title: '`async()` in tests',
      detail: 'JavaScript uses the same word for something else.',
      replacement: 'Use `waitForAsync()`. `ng update` does this for you.',
    },
    {
      title: 'Options without a type in `FormBuilder.group()`',
      detail: 'A spelling mistake in an option was no error.',
      replacement: 'Use the names from `AbstractControlOptions`, such as `validators`.',
    },
  ],
  upgrade: {
    summary:
      '`ng update` does most of the work. Afterwards, the build can show new type errors around pipes and forms.',
    command: 'ng update @angular/core@11 @angular/cli@11',
    guide: {
      title: 'Angular update guide, 10.2 to 11.0',
      url: 'https://angular.dev/update-guide?v=10.2-11.0',
      kind: 'docs',
    },
  },
  sources: [changelog, cliRelease, cliRelease111, updating, roadmap],
};
