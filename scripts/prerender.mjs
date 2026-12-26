// Post-build prerender: renders every route to static HTML so the content is there before JS runs.
// Runs after `vite build` (client, into dist/) and `vite build --ssr` (renderer, into dist-ssr/).
// Writes dist/index.html, dist/resume.html, dist/lab/<slug>.html and dist/404.html, plus
// sitemap.xml and robots.txt from the same route list and SITE_URL in src/site.ts.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');

const { render, headTags, pages, unlistedPages, notFoundMeta, SITE_URL } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const template = await readFile(join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('dist/index.html is missing the <!--app-head--> / <!--app-html--> markers');
}

// Flat files (resume.html, not resume/index.html): Netlify serves /resume from resume.html directly,
// whereas a folder index gets a 301 to /resume/, which wouldn't match the canonical URL.
const fileFor = (path) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`);

async function emit(url, meta, file) {
  const appHtml = await render(url);
  const html = template.replace('<!--app-head-->', () => headTags(meta)).replace('<!--app-html-->', () => appHtml);
  const out = join(dist, file);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, html);
  console.log(`  prerendered ${url.padEnd(28)} → dist/${file}`);
}

for (const p of pages) await emit(p.path, p, fileFor(p.path));
for (const p of unlistedPages) await emit(p.path, p, fileFor(p.path));
await emit('/404', notFoundMeta, '404.html');

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
await writeFile(join(dist, 'sitemap.xml'), sitemap);
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`  wrote dist/sitemap.xml (${pages.length} URLs) and dist/robots.txt`);

await rm(ssrDir, { recursive: true, force: true });
