// Renders public/og-image.png (1200×630), the link-preview image, with the site's own fonts and colours.
// Re-run after changing the name or positioning: node scripts/og-image.mjs
import { readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

// Playwright isn't a project dependency; use a global install (as scripts/tool-shots.mjs does).
const { chromium } = createRequire(import.meta.url)('playwright');

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const font = async (p) => `data:font/woff2;base64,${(await readFile(join(root, p))).toString('base64')}`;

const interTight = await font('node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2');
const hnThin = await font('public/fonts/HelveticaNowDisplay-Thin.woff2');
const hnLight = await font('public/fonts/HelveticaNowDisplay-Light.woff2');

const html = `<!doctype html><html><head><style>
@font-face { font-family: 'Inter Tight'; src: url(${interTight}) format('woff2'); font-weight: 100 900; }
@font-face { font-family: 'HN'; src: url(${hnThin}) format('woff2'); font-weight: 100 250; }
@font-face { font-family: 'HN'; src: url(${hnLight}) format('woff2'); font-weight: 300 500; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #ffffff; color: #0b0b0c; position: relative; overflow: hidden; }
.grid { position: absolute; inset: 0;
  background-image: linear-gradient(rgba(11,11,12,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(11,11,12,0.055) 1px, transparent 1px);
  background-size: 48px 48px; }
.band { position: absolute; left: 0; top: 0; bottom: 0; width: 28px; background: #a3164f; }
.copy { position: absolute; left: 112px; right: 96px; top: 50%; transform: translateY(-50%); }
.where { font-family: 'HN'; font-weight: 300; font-size: 30px; letter-spacing: 0.01em; color: #55525a; margin-bottom: 28px; }
h1 { font-family: 'Inter Tight'; font-weight: 700; font-size: 128px; line-height: 0.95; letter-spacing: -0.035em; }
.rule { width: 120px; height: 4px; background: #a3164f; margin: 44px 0 36px; }
p.pos { font-family: 'HN'; font-weight: 200; font-size: 58px; letter-spacing: -0.02em; color: #a3164f; }
</style></head><body>
<div class="grid"></div><div class="band"></div>
<div class="copy">
  <div class="where">New Orleans, Louisiana</div>
  <h1>Katelyn Mulkey</h1>
  <div class="rule"></div>
  <p class="pos">AI Operations &amp; Marketing Systems</p>
</div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: join(root, 'public/og-image.png') });
await browser.close();
console.log('wrote public/og-image.png');
