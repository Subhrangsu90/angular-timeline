# Contributing to Angular Timeline

Thank you for helping. This site is only useful if it's correct, so a fix to one wrong date is as welcome as a new feature.

By taking part you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).

## Ways to help

- **Report a mistake.** Use the [wrong or missing fact](https://github.com/Subhrangsu90/angular-timeline/issues/new?template=content.yml) form, and link to an official source.
- **Report a bug.** This includes anything that doesn't work by keyboard or with a screen reader.
- **Fix it yourself.** Small corrections can go straight to a pull request. For something bigger, such as a new page or a new topic, please open an issue first, so that nobody does the work twice.

## Set up

You need Node.js 22.22.3 or later, or 24.15 or later (see [.nvmrc](.nvmrc)).

```bash
git clone https://github.com/<your-account>/angular-timeline.git
cd angular-timeline
npm ci
npm start
```

`npm ci` also runs `npm run snippets`, which highlights the code examples and writes typed data to `src/app/content/generated`. That folder isn't committed. Run `npm run snippets` again after you change a code example, unless you restart `npm start`.

## How the content is organised

All of the history is TypeScript data, checked by the compiler and by tests. [docs/PLAN.md](docs/PLAN.md) describes the data model in full.

| What                                                        | Where                                                                                                     |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| The list of versions, their dates, eras and one-line themes | [src/app/content/versions.ts](src/app/content/versions.ts)                                                |
| Everything on one version page                              | [src/app/content/details/](src/app/content/details), one file for each version                            |
| Topics on the Features page, and their steps                | [src/app/content/topics.ts](src/app/content/topics.ts) and [evolutions.ts](src/app/content/evolutions.ts) |
| Code examples                                               | [content/snippets/](content/snippets)                                                                     |

### Rules for content

1. **Every feature needs an official source.** Use the Angular changelog, the docs for that version (for example `v17.angular.io`), the Angular blog, or an RFC. A test fails if a feature has none.
2. **A feature's status is its status in that version.** If something arrived as experimental in 17 and became stable in 18, it's `stability: 'experimental'` in 17, with `later: { stability: 'stable', since: '18' }`.
3. **Write plainly.** Use short sentences and everyday words, and explain each term the first time it appears. Say what problem developers had before the change, not only what changed.
4. **Code examples must be real for their version.** The "before" code should compile in the version before, and the "after" code in the version itself. Keep them short: just enough to show the difference.

### Add a code example

Code examples are plain files named `content/snippets/v<version>/<name>.<before|after>.<html|ts|js|json|scss|sh>`. For example, `content/snippets/v17/defer.before.ts` and `content/snippets/v17/defer.after.html`. Refer to them from a feature as `before: 'v17/defer.before'` and `after: 'v17/defer.after'`. A test fails if a file is missing.

### Add a new version

1. Add its ID to `VERSION_IDS` in [src/app/content/models.ts](src/app/content/models.ts).
2. Add its summary to [versions.ts](src/app/content/versions.ts).
3. Add `src/app/content/details/v<version>.ts`, and list it in [version-content.ts](src/app/content/version-content.ts).
4. Add its code examples under `content/snippets/v<version>/`.
5. Add steps to the topics it changed in [evolutions.ts](src/app/content/evolutions.ts).

The page is prerendered automatically.

## Code

[CLAUDE.md](CLAUDE.md) lists the conventions. AI coding assistants read it too. In short:

- Use standalone components, `input()`, `output()` and `model()`, signals with `computed()`, and the native `@if` and `@for` blocks
- Don't set `standalone: true` or `OnPush`, because both are the default in Angular 22
- Put host bindings in the `host` object, not in `@HostBinding` or `@HostListener`
- Style with Tailwind classes and the colour tokens in [src/styles.css](src/styles.css). Don't add new colours, because each pairing is checked for contrast
- Format with Prettier. Use your editor's format-on-save. Please don't reformat files your change doesn't touch

## Accessibility

Every change must keep the site at WCAG 2.2 AA. Before you open a pull request that changes the interface:

- Use it with the keyboard alone. Every control must be reachable and show a visible focus ring.
- Check it at 320 pixels wide, and in both light and dark mode.
- Run the axe check (see below).

## Checks

Run these before you open a pull request. GitHub Actions runs them on every pull request too.

```bash
npm test -- --watch=false   # unit and content tests
npm run build               # prerenders every page
npm run a11y                # axe on every page; needs the build
```

`npm run a11y` needs a Chromium browser. Install one with `npx playwright install chromium`, or it uses Edge or Chrome if you have them.

## Pull requests

- Keep each pull request to one change.
- Start the title with a type, as in the history: `feat:`, `fix:`, `content:`, `docs:` or `chore:`. For example, `content: correct the release date of Angular 9`.
- For a content change, link the sources you used.
- For a visual change, add before and after screenshots, at phone and desktop widths.

## License

By contributing, you agree that your code is released under the [MIT License](LICENSE), and your written content under [CC BY 4.0](LICENSE-CONTENT).
