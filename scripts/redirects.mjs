/** Static path redirects (301). Keys are pathname without query/hash. */
export const PATH_REDIRECTS = new Map([
  ['/blog', '/blog/'],
  ['/about', '/about/'],
  ['/affiliate-disclosure', '/about/'],
  ['/affiliate-disclosure/', '/about/'],
  ['/contact', '/support/'],
  ['/contact/', '/support/'],
  ['/support', '/support/'],
  ['/privacy', '/privacy/'],
  ['/terms', '/terms/'],
  ['/faq', '/faq/'],
  ['/cheats', '/'],
  ['/cheats/', '/'],
  ['/cheats/lite', '/'],
  ['/cheats/lite/', '/'],
  ['/cheats/pro', '/'],
  ['/cheats/pro/', '/'],
  ['/cheats/elite', '/'],
  ['/cheats/elite/', '/'],
  ['/cheats/compare', '/blog/'],
  ['/cheats/compare/', '/blog/'],
  ['/products/fragpunk-cheats/utilities', '/products/fragpunk-cheats/utilities/'],
  ['/products/fragpunk-cheats', '/products/fragpunk-cheats/'],
  ['/products/dota-2-cheats/utilities', '/products/fragpunk-cheats/utilities/'],
  ['/products/dota-2-cheats', '/products/fragpunk-cheats/'],
  ['/products/dota-2-cheats/', '/products/fragpunk-cheats/'],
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
  ['/overwatch-2-esp', '/features/'],
  ['/overwatch-2-esp/', '/features/'],
  ['/overwatch-2-aimbot', '/features/'],
  ['/overwatch-2-aimbot/', '/features/'],
  ['/overwatch-2-triggerbot', '/features/'],
  ['/overwatch-2-triggerbot/', '/features/'],
  ['/overwatch-2-faceit-cheats', '/features/'],
  ['/overwatch-2-faceit-cheats/', '/features/'],
  ['/best-overwatch-2-cheats', '/fragpunk-cheats-pricing/'],
  ['/best-overwatch-2-cheats/', '/fragpunk-cheats-pricing/'],
  ['/cloud-dma-overwatch-2', '/cloud-dma/'],
  ['/cloud-dma-overwatch-2/', '/cloud-dma/'],
  ['/arc-raiders-esp', '/features/'],
  ['/arc-raiders-esp/', '/features/'],
  ['/arc-raiders-aimbot', '/features/'],
  ['/arc-raiders-aimbot/', '/features/'],
  ['/arc-raiders-account-vs-hardware-ban', '/fragpunk-cheats-pricing/'],
  ['/arc-raiders-account-vs-hardware-ban/', '/fragpunk-cheats-pricing/'],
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
  ['/arena-breakout-infinite-esp', '/features/'],
  ['/arena-breakout-infinite-esp/', '/features/'],
  ['/arena-breakout-infinite-aimbot', '/features/'],
  ['/arena-breakout-infinite-aimbot/', '/features/'],
]);

/** Paths that should not receive a forced trailing slash. */
export const TRAILING_SLASH_SKIP = /\.[a-z0-9]+$/i;

export function resolvePathRedirect(pathname) {
  const direct = PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/') && !TRAILING_SLASH_SKIP.test(pathname)) {
    return `${pathname}/`;
  }

  return null;
}