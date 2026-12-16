<div align="center">

<img src=".github/logo/angular-timeline-logo-light.svg" alt="" width="64" height="64">

# Angular Timeline

[![CI](https://github.com/Subhrangsu90/angular-timeline/actions/workflows/ci.yml/badge.svg)](https://github.com/Subhrangsu90/angular-timeline/actions/workflows/ci.yml)
[![Code: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](LICENSE)
[![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-lightgrey.svg)](LICENSE-CONTENT)

</div>

How Angular changed, version by version: what each release introduced, why it was needed, and how the code looked before and after.

**Live site: <https://angular-timeline.vercel.app>**

[![The Angular Timeline home page: the title “How Angular changed, version by version” above a band of versions 1 to 22, coloured by era](public/share.png)](https://angular-timeline.vercel.app)

## What's on the site

- **Timeline:** every major version from AngularJS to Angular 22, grouped into five eras. You can search it by feature, code or version number, and filter by part of Angular.
- **Version pages:** what each version introduced and why, with code before and after. They also list the breaking changes, the deprecations and how to upgrade. Experimental and preview features say what happened to them later.
- **Features:** how one part of Angular changed over the years, such as forms, templates or change detection.
- **Compare:** everything that changed between any two versions.

Every fact links to an official source, such as a changelog, a guide or a release post.

It's for developers who are learning Angular, upgrading an old app, or preparing for an interview.

## Run it locally

You need [Node.js](https://nodejs.org) 22.22.3 or later, or 24.15 or later. The [.nvmrc](.nvmrc) file says which version to use.

```bash
git clone https://github.com/Subhrangsu90/angular-timeline.git
cd angular-timeline
npm ci
npm start
```

Then open <http://localhost:4200>.

## Scripts

| Command            | What it does                                                                                                                                                     |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm start`        | Starts the development server                                                                                                                                    |
| `npm test`         | Runs the unit and content tests with Vitest. Add `-- --watch=false` to run them once                                                                             |
| `npm run build`    | Prerenders every page to `dist/angular-timeline/browser`, with the 404 page, the sitemap and `robots.txt`                                                        |
| `npm run a11y`     | Checks every built page with axe, at phone and desktop widths, in light and dark. Run `npm run build` first. `npm run a11y -- version/17` checks only some pages |
| `npm run snippets` | Highlights the code examples and builds the search index. It runs by itself before `start`, `build` and `test`                                                   |

The accessibility check needs a Chromium browser. It uses Playwright's Chromium if it's installed (`npx playwright install chromium`). Otherwise it uses Edge or Chrome.

## How it's built

- [Angular 22](https://angular.dev) without Zone.js, with signals and standalone components
- Every page is prerendered to static HTML, then hydrated in the browser
- [Tailwind CSS 4](https://tailwindcss.com) and [Angular Aria](https://www.npmjs.com/package/@angular/aria) for the selects and tabs
- [Shiki](https://shiki.style) highlights the code when the site is built, so no highlighter runs in the browser
- [Vitest](https://vitest.dev) for tests and [axe](https://github.com/dequelabs/axe-core) with [Playwright](https://playwright.dev) for accessibility
- Hosted on [Vercel](https://vercel.com), which publishes every push to `master`

```text
content/snippets/       Code examples, one file for each side: v17/defer.before.ts, v17/defer.after.html
src/app/content/        The history itself: versions, features, topics and sources
src/app/core/           Layout, navigation, page titles and the era rail
src/app/features/       One folder for each page: timeline, version detail, features, compare
src/app/shared/         Small parts used on several pages: code viewer, select, status tags
scripts/                Build steps and the accessibility check
docs/PLAN.md            The plan, the data model and the quality checks
```

## Accessibility

The site must meet WCAG 2.2 AA. axe finds no problems on any page, in either theme, at 390 and 1280 pixels wide. Everything works by keyboard. Pages work from 320 pixels wide, and in Windows high-contrast mode.

If something doesn't work with your keyboard, screen reader or other assistive technology, please [open an issue](https://github.com/Subhrangsu90/angular-timeline/issues/new/choose). We treat that as a bug.

## Contributing

Corrections are the most useful help, especially a wrong date, a missing feature, or a code example that wouldn't compile in its version. Read [CONTRIBUTING.md](CONTRIBUTING.md) to see how the content is organised and which checks must pass.

Everyone who takes part agrees to the [Code of Conduct](CODE_OF_CONDUCT.md). To report a security problem, see [SECURITY.md](SECURITY.md).

## License

- The code is under the [MIT License](LICENSE). This includes the code examples in `content/snippets/`.
- The written history is under the [Creative Commons Attribution 4.0 International License](LICENSE-CONTENT) (CC BY 4.0). That's the text in `src/app/content/versions.ts`, `evolutions.ts`, `topics.ts`, `categories.ts` and `details/`. You can share and adapt it for any purpose, as long as you give credit, link to the license and say if you changed it. For example: “Based on [Angular Timeline](https://angular-timeline.vercel.app) by Subhrangsu Bera, CC BY 4.0.”
- The Archivo font is under the [SIL Open Font License](public/fonts/archivo-LICENSE.txt).
- The logo is adapted from the [Angular logo](https://angular.dev/press-kit), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Angular is a trademark of Google LLC. This project isn't affiliated with or endorsed by Google or the Angular team.
