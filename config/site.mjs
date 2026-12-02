/**
 * Canonical site host — imported by Astro, src/data/site.ts, and Node build scripts.
 */

export const SITE_HOST = 'deadlock-cheats.org';
export const SITE_URL = `https://${SITE_HOST}`;

/** Indexable commercial and feature URLs (verify-seo audits these). */
export const INDEXABLE_MONEY_ROUTES = [
  '/',
  '/deadlock-aimbot/',
  '/deadlock-esp/',
  '/deadlock-cheats-price/',
  '/cloud-dma/',
  '/system-requirements/',
];

function showcaseImage(siteUrl, file, title) {
  return { loc: `${siteUrl}/images/showcase/${file}`, title };
}

/** Google sitemap image namespace entries. Files live under /images/showcase/. */
export function buildSitemapImages(siteUrl = SITE_URL) {
  const shot = (file, title) => showcaseImage(siteUrl, file, title);
  return {
    '/': [shot('uptown-hero-boxes.webp', 'Hero boxes with health bars and distance labels on an Uptown street')],
    '/deadlock-aimbot/': [shot('crosshair-target-box.webp', 'Green target box inside the crosshair')],
    '/deadlock-esp/': [shot('inferno-health-radar.webp', 'Inferno box with health, ability icons, and a circular radar')],
    '/deadlock-cheats-price/': [shot('street-objective-minimap.webp', 'Street objective with a kill banner and corner map')],
    '/cloud-dma/': [shot('highlighted-street-figures.webp', 'Highlighted figures with health bars on a test street')],
    '/system-requirements/': [shot('indoor-player-box.webp', 'Indoor player box used as a match example on the setup page')],
  };
}