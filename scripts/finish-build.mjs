// Adds what a static host needs to the built site. Runs after `npm run build`.
// - 404.html: hosts show it, with the 404 status, for addresses that don't exist
// - sitemap.xml and robots.txt: help search engines find every page
import { glob, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const site = join(import.meta.dirname, '../dist/angular-timeline/browser');

await rename(join(site, '404/index.html'), join(site, '404.html'));
await rm(join(site, '404'), { recursive: true });
// An empty page for hosts that render in the browser. Every page here is already written.
await rm(join(site, 'index.csr.html'), { force: true });

// Each page names its own address, so the address of the site is only in page-metadata.ts.
const addresses = [];
for await (const file of glob('**/index.html', { cwd: site })) {
  const html = await readFile(join(site, file), 'utf8');
  const address = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!address) throw new Error(`${file} has no canonical link`);
  addresses.push(address);
}
addresses.sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));

const sitemap = new URL('/sitemap.xml', addresses[0]).href;
await writeFile(
  join(site, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${addresses.map((address) => `  <url><loc>${address}</loc></url>`).join('\n')}
</urlset>
`,
);
await writeFile(join(site, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`);

console.log(`Added 404.html, robots.txt and a sitemap of ${addresses.length} pages.`);
