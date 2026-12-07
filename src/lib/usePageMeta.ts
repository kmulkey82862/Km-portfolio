import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { absoluteUrl, metaFor, notFoundMeta } from '../site';

function setTag(selector: string, create: () => HTMLElement, attr: string, value: string | null) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (value === null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

const meta = (key: 'name' | 'property', name: string) => () => {
  const m = document.createElement('meta');
  m.setAttribute(key, name);
  return m;
};

/**
 * Keeps the head in sync with the current route during client navigation.
 * The same values are written into the static HTML at build time (see src/site.ts).
 */
export function usePageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const m = metaFor(pathname);
    const indexable = m !== notFoundMeta;
    const url = indexable ? absoluteUrl(m.path) : null;
    document.title = m.title;
    setTag('meta[name="description"]', meta('name', 'description'), 'content', m.description);
    setTag('meta[property="og:title"]', meta('property', 'og:title'), 'content', m.title);
    setTag('meta[property="og:description"]', meta('property', 'og:description'), 'content', m.ogDescription ?? m.description);
    setTag('meta[property="og:url"]', meta('property', 'og:url'), 'content', url);
    setTag(
      'link[rel="canonical"]',
      () => {
        const l = document.createElement('link');
        l.rel = 'canonical';
        return l;
      },
      'href',
      url,
    );
  }, [pathname]);
}
