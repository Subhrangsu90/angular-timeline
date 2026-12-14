# AngularTimeline

The history of Angular, version by version: what each release introduced, why, and how the code changed. See [docs/PLAN.md](docs/PLAN.md) for the plan and its progress.

The site is online at <https://angular-timeline.vercel.app>. Vercel publishes every push to `master`.

## Code examples

Code examples are plain files named `content/snippets/v<version>/<name>.<before|after>.<html|ts|js|json|scss|sh>`. After adding or changing one, run:

```bash
npm run snippets
```

This highlights the code and writes typed data to `src/app/content/generated`, which is not committed. It also runs on `npm install` and before `npm start`, `npm run build` and `npm test`. If you call `ng` directly, run it yourself first.

## About this project

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.1.6.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the site run:

```bash
npm run build
```

This writes every page as a static file to `dist/angular-timeline/browser`, and adds the 404 page, the sitemap and `robots.txt`. Calling `ng build` directly leaves those three out.

If the address of the site changes, change it in `src/app/core/page-metadata.ts`.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
