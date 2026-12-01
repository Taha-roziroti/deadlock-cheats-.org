/**
 * Canonical site host — imported by Astro, src/data/site.ts, and Node build scripts.
 */

export const SITE_HOST = 'fragpunk-cheat.com';
export const SITE_URL = `https://${SITE_HOST}`;

/** Indexable commercial and feature URLs (verify-seo audits these). */
export const INDEXABLE_MONEY_ROUTES = [
  '/',
  '/fragpunk-cheats-pricing/',
  '/features/',
  '/cloud-dma/',
  '/system-requirements/',
  '/faq/',
];

function showcaseImage(siteUrl, basename, title) {
  return { loc: `${siteUrl}/images/showcase/${basename}.webp`, title };
}

/** Google sitemap image namespace entries (keep in sync with showcased product shots). */
export function buildSitemapImages(siteUrl = SITE_URL) {
  return {
    '/': [
      showcaseImage(siteUrl, 'training-aimbot-scope', 'FragPunk training range aim assist preview'),
    ],
    '/fragpunk-cheats-pricing/': [
      showcaseImage(siteUrl, 'match-aimbot-fov', 'FragPunk live match FOV overlay'),
    ],
    '/features/': [
      showcaseImage(siteUrl, 'match-esp-skeleton', 'FragPunk skeleton ESP through cover'),
    ],
    '/cloud-dma/': [
      showcaseImage(siteUrl, 'match-reloading-corridor', 'FragPunk corridor with squad ESP tags'),
    ],
    '/system-requirements/': [
      showcaseImage(siteUrl, 'match-dark-corridor', 'FragPunk low-light corridor HUD'),
    ],
    '/faq/': [
      showcaseImage(siteUrl, 'training-esp-indicators', 'FragPunk training ESP indicators'),
    ],
  };
}