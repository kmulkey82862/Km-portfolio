// Site-wide URL and per-page meta. The prerender step (scripts/prerender.mjs) writes these
// into each page's static HTML; usePageMeta keeps them in sync during client navigation.
import { labDemos } from './content/lab';
import { profile } from './content/profile';

/**
 * The one place the public domain lives. Canonical links, og:url, og:image, the sitemap
 * and robots.txt all use it. Switch to 'https://katelynmulkey.com' once the domain is connected.
 */
export const SITE_URL = 'https://kmulkey.netlify.app';

export const SITE_NAME = `${profile.firstName} ${profile.lastName}`;
const DEFAULT_TITLE = `${SITE_NAME} · ${profile.positioning}`;
const DEFAULT_DESCRIPTION =
  'Portfolio of Katelyn Mulkey, AI operations and marketing systems: tools, automations, websites, creative work, and résumé.';

export const OG_IMAGE = {
  path: '/og-image.png',
  width: 1200,
  height: 630,
  alt: `${SITE_NAME}, ${profile.positioning}`,
};

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  /** Social card description; falls back to description. */
  ogDescription?: string;
  /** Kept out of search and the sitemap: pages shared by link only. */
  noindex?: boolean;
};

const page = (path: string, name: string | undefined, description: string, ogDescription?: string): PageMeta => ({
  path,
  title: name ? `${name} · ${SITE_NAME}` : DEFAULT_TITLE,
  description,
  ogDescription,
});

/** Every indexable route, in sitemap order. */
export const pages: PageMeta[] = [
  page('/', undefined, DEFAULT_DESCRIPTION, 'Tools, automations, websites, creative work, and résumé.'),
  page('/resume', 'Résumé', profile.summary),
  ...labDemos.map((d) => page(`/lab/${d.slug}`, d.title, d.blurb)),
];

/** Pages shared by direct link only: prerendered, but not in the sitemap and marked noindex. */
export const unlistedPages: PageMeta[] = [
  { ...page('/japonica-rail', 'Japonica Works clothing rail', 'Interactive clothing rail with the Japonica Works shirt and hoodie mockups.'), noindex: true },
];

export const notFoundMeta: PageMeta = page('/404', 'Not found', 'This page doesn’t exist.');

export function metaFor(pathname: string): PageMeta {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return pages.find((p) => p.path === path) ?? unlistedPages.find((p) => p.path === path) ?? notFoundMeta;
}

export const absoluteUrl = (path: string) => SITE_URL + (path === '/' ? '/' : path);

/** Structured data for the home page. Email only: no phone number on the public site. */
export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE_NAME,
    jobTitle: profile.positioning,
    url: absoluteUrl('/'),
    image: absoluteUrl(OG_IMAGE.path),
    email: `mailto:${profile.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'New Orleans', addressRegion: 'LA' },
    alumniOf: 'University of New Orleans',
    ...(profile.linkedin ? { sameAs: [profile.linkedin] } : {}),
  };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The <head> tags for one page, as static HTML. */
export function headTags(meta: PageMeta): string {
  const url = absoluteUrl(meta.path);
  const image = absoluteUrl(OG_IMAGE.path);
  const og = meta.ogDescription ?? meta.description;
  const isNotFound = meta === notFoundMeta;
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    isNotFound ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    meta.noindex ? `<meta name="robots" content="noindex" />` : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(og)}" />`,
    isNotFound ? '' : `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${esc(OG_IMAGE.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:image:alt" content="${esc(OG_IMAGE.alt)}" />`,
  ];
  if (meta.path === '/') {
    tags.push(`<script type="application/ld+json">${JSON.stringify(personSchema()).replace(/</g, '\\u003c')}</script>`);
  }
  return tags.filter(Boolean).join('\n    ');
}
