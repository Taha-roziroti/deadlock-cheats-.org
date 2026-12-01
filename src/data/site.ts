/** Canonical SEO / site identity — host from config/site.mjs. */

import { SITE_HOST as CANONICAL_HOST, SITE_URL as CANONICAL_URL, buildSitemapImages } from '../../config/site.mjs';
import { PLACEHOLDER_COPY } from './placeholders';

export const SITE_HOST = CANONICAL_HOST;
export const SITE_URL = CANONICAL_URL;

export const SITE_NAME = PLACEHOLDER_COPY.siteName;
export const SITE_BRAND = SITE_NAME;
export const SUPPORT_EMAIL = `support@${SITE_HOST}`;

export const PRODUCT_BASE = '/';
export const TITLE_PREFIX = PLACEHOLDER_COPY.title;

export const PRODUCT_ID = `${SITE_URL}/#product`;

export const SITE_PURPOSE =
  'Independent FragPunk product guides, in-game showcase screenshots, and affiliate checkout bridges for Windows PC shoppers.';

export const SITE_ABOUT = ['Product guides', 'Feature pages', 'Checkout paths', 'Support', 'Windows PC'] as const;

export const LISTED_PRICES = {
  monthlyUsd: 0,
  lifetimeUsd: 0,
  cloudDmaLifetimeUsd: 0,
} as const;

export const SEO_ROUTE_INTENTS: Record<string, string> = {
  '/': 'FragPunk cheats',
  '/fragpunk-cheats-pricing/': 'FragPunk cheats price',
  '/features/': 'FragPunk cheat features',
  '/cloud-dma/': 'FragPunk Cloud DMA',
  '/system-requirements/': 'FragPunk cheat requirements',
  '/faq/': 'FragPunk cheat updates',
};

export { INDEXABLE_MONEY_ROUTES } from '../../config/site.mjs';

const og = (file: string) => `/og/${file}`;

export const OG_IMAGES: Record<string, string> = {
  '/': og('home.jpg'),
  '/fragpunk-cheats-pricing/': og('pricing.jpg'),
  '/features/': og('default.jpg'),
  '/cloud-dma/': og('cloud-dma.jpg'),
  '/system-requirements/': og('requirements.jpg'),
  '/faq/': og('faq.jpg'),
  '/fragpunk-esp/': og('default.jpg'),
  '/fragpunk-aimbot/': og('default.jpg'),
  '/fragpunk-triggerbot/': og('default.jpg'),
  '/fragpunk-competitive/': og('default.jpg'),
  '/best-fragpunk-cheats/': og('pricing.jpg'),
  '/cloud-dma-fragpunk/': og('cloud-dma.jpg'),
  '/guides/system-requirements/': og('requirements.jpg'),
  '/guides/cloud-dma-setup/': og('cloud-dma-setup.jpg'),
  default: og('default.jpg'),
};

export function ogImageForPath(pathname: string): string {
  const path = pathname.endsWith('/') || pathname === '' ? pathname || '/' : `${pathname}/`;
  return OG_IMAGES[path] ?? OG_IMAGES.default!;
}

export const SITEMAP_IMAGES = buildSitemapImages(SITE_URL) as Record<string, { loc: string; title: string }[]>;

/**
 * Legacy keyword paths → canonical FragPunk routes (sync with scripts/verify-redirects.mjs).
 * Canonical Cloud DMA guide: /cloud-dma/ (not /cloud-dma-fragpunk/).
 */
export const KEYWORD_REDIRECTS: [string, string][] = [
  ['/pricing', '/fragpunk-cheats-pricing/'],
  ['/pricing/', '/fragpunk-cheats-pricing/'],
  ['/hwid-spoofer', '/'],
  ['/hwid-spoofer/', '/'],
  ['/guides/borderlands-3-cheat-system-requirements', '/system-requirements/'],
  ['/guides/borderlands-3-cheat-system-requirements/', '/system-requirements/'],
  ['/cloud-dma-setup', '/cloud-dma/'],
  ['/cloud-dma-setup/', '/cloud-dma/'],
  ['/guides/cloud-dma-setup', '/cloud-dma/'],
  ['/guides/cloud-dma-setup/', '/cloud-dma/'],
  ['/sitemap-index.xml', '/sitemap.xml'],
  ['/sitemap-0.xml', '/sitemap.xml'],
  ['/dota-2-vac-ban-risk', '/fragpunk-cheats-pricing/'],
  ['/dota-2-vac-ban-risk/', '/fragpunk-cheats-pricing/'],
  ['/dota-2-maphack', '/features/'],
  ['/dota-2-maphack/', '/features/'],
  ['/dota-2-hero-esp', '/features/'],
  ['/dota-2-hero-esp/', '/features/'],
  ['/dota-2-scripts', '/features/'],
  ['/dota-2-scripts/', '/features/'],
  ['/dota-2-cheats-review', '/fragpunk-cheats-pricing/'],
  ['/dota-2-cheats-review/', '/fragpunk-cheats-pricing/'],
  ['/arena-breakout-infinite-esp/', '/features/'],
  ['/arena-breakout-infinite-aimbot/', '/features/'],
  ['/arc-raiders-esp/', '/features/'],
  ['/arc-raiders-aimbot/', '/features/'],
];