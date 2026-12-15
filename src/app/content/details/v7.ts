import { Source, VersionDetail } from '../models';

const changelog: Source = {
  title: 'Angular changelog archive, 7.x',
  url: 'https://github.com/angular/angular/blob/main/CHANGELOG_ARCHIVE.md',
  kind: 'changelog',
};
const cdkChangelog: Source = {
  title: 'Angular CDK 7.0.0 changelog',
  url: 'https://github.com/angular/components/blob/7.0.0/CHANGELOG.md',
  kind: 'changelog',
};

export const v7: VersionDetail = {
  id: '7',
  background: [
    'The framework itself changed little in this version. Ivy, the next engine, was still in development.',
    'Some common parts of a user interface were still hard to build. A list with thousands of rows made the page slow, and drag and drop needed another library.',
    'The Component Dev Kit, or CDK, is a set of building blocks without a design of their own. Angular 7 filled it with the two parts that were missing most.',
  ],
  highlights: ['cli-prompts', 'virtual-scroll', 'drag-drop'],
  features: [
    {
      id: 'virtual-scroll',
      title: 'Virtual scrolling for long lists',
      since: '7',
      stability: 'stable',
      category: 'components',
      what: '`<cdk-virtual-scroll-viewport>` creates only the rows that fit on the screen. While the user scrolls, it uses the same elements again for other rows.',
      why: 'Every row costs time and memory, even when nobody sees it. With virtual scrolling, the page holds about one screen of rows, however long the list is.',
      before: 'v7/virtual-scroll.before',
      after: 'v7/virtual-scroll.after',
      sources: [
        {
          title: 'Angular CDK 7 guide: Scrolling',
          url: 'https://github.com/angular/components/blob/7.0.0/src/cdk/scrolling/scrolling.md',
          kind: 'docs',
        },
        cdkChangelog,
      ],
    },
    {
      id: 'drag-drop',
      title: 'Drag and drop',
      since: '7',
      stability: 'stable',
      category: 'components',
      what: 'Add `cdkDrag` to an element and it can be moved. Inside a `cdkDropList`, the other items make room for it. It works with a mouse and on touch screens.',
      why: 'The drag and drop built into browsers takes a lot of code, and lists that reorder themselves take even more. Apps usually added a separate library for it.',
      after: 'v7/drag-drop.after',
      sources: [
        {
          title: 'Angular CDK 7 guide: Drag and drop',
          url: 'https://github.com/angular/components/blob/7.0.0/src/cdk/drag-drop/drag-drop.md',
          kind: 'docs',
        },
        cdkChangelog,
      ],
    },
    {
      id: 'cli-prompts',
      title: 'The CLI asks questions',
      since: '7',
      stability: 'stable',
      category: 'tooling',
      what: '`ng new` asks if you want routing and which kind of stylesheet you prefer. Other packages can ask their own questions too.',
      why: 'The options existed before, but you had to read the documentation to know about them. It was easy to miss one and end up with an app without routing.',
      before: 'v7/cli-prompts.before',
      after: 'v7/cli-prompts.after',
      sources: [
        {
          title: 'Angular CLI 7 source: options of ng new',
          url: 'https://github.com/angular/angular-cli/blob/v7.0.0/packages/schematics/angular/ng-new/schema.json',
          kind: 'docs',
        },
        {
          title: 'Angular CLI 7 reference: ng new',
          url: 'https://v7.angular.io/cli/new',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'budgets',
      title: 'New apps get a size limit',
      since: '7',
      stability: 'stable',
      category: 'tooling',
      what: 'A new app warns you when its first download passes 2\u00a0MB and stops the build at 5\u00a0MB. You can change the limits in `angular.json`.',
      why: 'An app grows a little with every package, and nobody notices. Limits were possible since CLI 1.7, but only for people who set them up.',
      after: 'v7/budgets.after',
      sources: [
        {
          title: 'Angular 7 guide: Building and serving',
          url: 'https://v7.angular.io/guide/build',
          kind: 'docs',
        },
        {
          title: 'Angular CLI 7 source: settings of a new app',
          url: 'https://github.com/angular/angular-cli/blob/v7.0.0/packages/schematics/angular/application/index.ts#L176-L180',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'slots',
      title: 'Slots in Angular Elements',
      since: '7',
      stability: 'experimental',
      later: { stability: 'stable', since: '7.1' },
      category: 'components',
      what: 'A component that becomes a custom element can use Shadow DOM and the standard `<slot>` tag. The page that uses it decides what goes into each slot.',
      why: '`<ng-content>` is an idea that only Angular knows. Other pages need the standard way to put content into an element.',
      after: 'v7/slots.after',
      sources: [
        changelog,
        {
          title: 'Angular 7 guide: Angular Elements',
          url: 'https://v7.angular.io/guide/elements',
          kind: 'docs',
        },
      ],
    },
    {
      id: 'url-tree-guard',
      title: 'A guard can return where to go',
      since: '7.1',
      stability: 'stable',
      category: 'routing',
      what: 'A route guard can return a `UrlTree` instead of `true` or `false`. The router then goes to that address.',
      why: 'Before this, a guard called `navigate()` and returned `false`. That started a second navigation while the first one was still running.',
      before: 'v7/url-tree-guard.before',
      after: 'v7/url-tree-guard.after',
      sources: [
        {
          title: 'Angular 7 API: CanActivate',
          url: 'https://v7.angular.io/api/router/CanActivate',
          kind: 'docs',
        },
        changelog,
      ],
    },
    {
      id: 'navigation-state',
      title: 'Send data along with a navigation',
      since: '7.2',
      stability: 'stable',
      category: 'routing',
      what: 'A link or a call to `navigate()` can carry a `state` object. The next page reads it with `getCurrentNavigation()`.',
      why: 'Some data does not belong in the URL, for example where the user came from. People kept it in a service and had to clean it up later.',
      after: 'v7/navigation-state.after',
      sources: [
        {
          title: 'Angular 7 API: NavigationExtras',
          url: 'https://v7.angular.io/api/router/NavigationExtras',
          kind: 'docs',
        },
        changelog,
      ],
    },
  ],
  smallApis: [
    {
      title: '`ng new --experimental-ivy`',
      detail: 'Creates an app that uses the unfinished Ivy engine.',
      since: '7',
      stability: 'experimental',
    },
    {
      title: '`autosize` for virtual scrolling',
      detail: 'Handles rows of different heights. It is in `@angular/cdk-experimental`.',
      since: '7',
      stability: 'experimental',
    },
  ],
  breakingChanges: [
    {
      title: 'TypeScript 3.1',
      detail: 'Earlier versions are no longer supported.',
    },
  ],
  deprecations: [],
  upgrade: {
    summary:
      'One of the easiest updates. If your app already uses RxJS 6 without `rxjs-compat`, there is little left to change.',
    command: 'ng update @angular/core@7 @angular/cli@7',
    guide: {
      title: 'Angular update guide, 6.1 to 7.0',
      url: 'https://angular.dev/update-guide?v=6.1-7.0',
      kind: 'docs',
    },
  },
  sources: [changelog, cdkChangelog],
};
