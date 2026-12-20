// Build-time renderer used by scripts/prerender.mjs. Not shipped to the browser.
import React from 'react';
import { renderToPipeableStream, renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Writable } from 'node:stream';
import App from './App';

export { headTags, metaFor, notFoundMeta, pages, SITE_URL, unlistedPages } from './site';

const tree = (url: string) => (
  <React.StrictMode>
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  </React.StrictMode>
);

/** Resolves once every lazy page on this route has loaded. */
function loadLazyPages(url: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const stream = renderToPipeableStream(tree(url), {
      onAllReady() {
        stream.pipe(new Writable({ write: (_c, _e, cb) => cb() }));
        resolve();
      },
      onShellError: reject,
      onError: reject,
    });
  });
}

/**
 * Renders a route to HTML with the full page content. The streaming pass loads the lazy pages;
 * the final markup comes from renderToString, which avoids a React 18 streaming bug that
 * corrupts some multi-byte characters (e.g. ▶) at buffer boundaries.
 */
export async function render(url: string): Promise<string> {
  await loadLazyPages(url);
  return renderToString(tree(url));
}
