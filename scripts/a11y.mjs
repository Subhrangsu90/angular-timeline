// Runs axe on every prerendered page of the build, in the light and dark theme, on a wide screen
// and a phone. Also opens the parts that only show after a click. Run `npm run build` first.
//
// Usage: npm run a11y               all pages
//        npm run a11y -- version    only pages whose path starts with /version
import AxeBuilder from '@axe-core/playwright';
import { createReadStream } from 'node:fs';
import { readdir, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, relative, sep } from 'node:path';
import { chromium } from 'playwright';

const root = join(import.meta.dirname, '../dist/angular-timeline/browser');
// Without its slash, because Git Bash on Windows turns “/version” into a folder.
const only = `/${(process.argv[2] ?? '').replace(/^\/+/, '')}`;

/** Every rule that axe has for WCAG 2.2 A and AA, and its best practices. */
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa', 'best-practice'];

const SCREENS = [
  { name: 'wide', viewport: { width: 1280, height: 900 } },
  { name: 'phone', viewport: { width: 390, height: 844 } },
];
const SCHEMES = ['light', 'dark'];

/** Parts of a page that only appear after a click. */
const STATES = [
  {
    name: 'the list of a select',
    path: '/',
    screen: 'wide',
    open: (page) => page.locator('[role="combobox"]').first().click(),
  },
  {
    name: 'the On this page menu',
    path: '/version/21',
    screen: 'phone',
    open: (page) => page.locator('app-contents[bar] summary').click(),
  },
  {
    name: 'the Before tab',
    path: '/version/21',
    screen: 'phone',
    open: (page) => page.locator('[role="tab"]', { hasText: 'Before' }).first().click(),
  },
  {
    name: 'all breaking changes',
    path: '/version/21',
    screen: 'wide',
    open: (page) => page.getByRole('button', { name: /^Show all \d+ breaking changes$/ }).click(),
  },
];

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
};

async function findPages(dir) {
  const pages = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      pages.push(...(await findPages(path)));
    } else if (entry.name === 'index.html') {
      const route = relative(root, dir).split(sep).join('/');
      pages.push(`/${route}`);
    } else if (entry.name === '404.html' && dir === root) {
      // The page for an address that doesn’t exist.
      pages.push('/404.html');
    }
  }
  return pages;
}

/** Serves the build as a static site: /version/21 is version/21/index.html. */
function serve() {
  const server = createServer(async (request, response) => {
    const path = decodeURIComponent(new URL(request.url, 'http://x').pathname);
    let file = join(root, path);
    if (!file.startsWith(root)) {
      response.writeHead(403).end();
      return;
    }
    try {
      if ((await stat(file)).isDirectory()) {
        file = join(file, 'index.html');
      }
      await stat(file);
    } catch {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
    createReadStream(file).pipe(response);
  });
  return new Promise((resolve) => server.listen(0, () => resolve(server)));
}

/** Playwright’s own Chromium if it is installed, else Edge or Chrome from this computer. */
async function launch() {
  for (const channel of [undefined, 'msedge', 'chrome']) {
    try {
      return await chromium.launch({ channel });
    } catch {
      // Try the next one.
    }
  }
  throw new Error('No browser found. Run `npx playwright install chromium`.');
}

const server = await serve();
const origin = `http://localhost:${server.address().port}`;
const browser = await launch();
const pages = (await findPages(root)).filter((path) => path.startsWith(only)).sort();

/** Rule ID → its description and where it failed. */
const failures = new Map();
let checks = 0;

async function check(path, screen, scheme, state) {
  const context = await browser.newContext({ viewport: screen.viewport, colorScheme: scheme });
  const page = await context.newPage();
  try {
    await page.goto(origin + path, { waitUntil: 'networkidle' });
    if (state) {
      await state.open(page);
      await page.waitForTimeout(300);
      // A click can leave the page scrolled so that something sits under the sticky menu bar of a
      // phone, which axe would count as a covered target. Every other view starts at the top too.
      await page.evaluate(() => window.scrollTo(0, 0));
    }
    const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    checks++;
    const where = `${path} (${screen.name}, ${scheme}${state ? `, ${state.name}` : ''})`;
    for (const violation of violations) {
      const failure = failures.get(violation.id) ?? {
        impact: violation.impact,
        help: violation.help,
        url: violation.helpUrl,
        places: [],
      };
      for (const node of violation.nodes) {
        failure.places.push(
          `${where}: ${node.target.join(' ')}\n      ${node.failureSummary.replace(/\n/g, '\n      ')}`,
        );
      }
      failures.set(violation.id, failure);
    }
  } finally {
    await context.close();
  }
}

for (const path of pages) {
  for (const screen of SCREENS) {
    for (const scheme of SCHEMES) {
      await check(path, screen, scheme);
    }
  }
}
for (const state of STATES.filter(({ path }) => path.startsWith(only))) {
  const screen = SCREENS.find(({ name }) => name === state.screen);
  for (const scheme of SCHEMES) {
    await check(state.path, screen, scheme, state);
  }
}

await browser.close();
server.close();

console.log(`Checked ${pages.length} pages and ${checks} views with axe.`);
if (!failures.size) {
  console.log('No problems found.');
} else {
  for (const [id, { impact, help, url, places }] of failures) {
    console.log(`\n${id} (${impact}): ${help}\n  ${url}`);
    for (const place of places.slice(0, 12)) {
      console.log(`  - ${place}`);
    }
    if (places.length > 12) {
      console.log(`  … and ${places.length - 12} more`);
    }
  }
  process.exitCode = 1;
}
