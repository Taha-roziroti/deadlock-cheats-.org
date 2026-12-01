/** External checkout destinations (Zadeyo affiliate bridge). */
const ZADEYO_BASE = 'https://zadeyo.com/go/TAHA';

const zadeyoProduct = (path, query = '') =>
  `${ZADEYO_BASE}?to=${encodeURIComponent(path)}${query ? `&${query}` : ''}`;

export const CHECKOUT_URLS = {
  mainProduct: zadeyoProduct('/products/fragpunk-novaxware', 'sf=zadeyo'),
  cloudDma: zadeyoProduct('/products/cloud-dma'),
  hwidSpoofer: zadeyoProduct('/products/hwid-spoofer'),
  fragpunk: zadeyoProduct('/products/fragpunk-novaxware', 'sf=zadeyo'),
  skinChanger: zadeyoProduct('/products/fragpunk-novaxware', 'sf=zadeyo'),
  ugc: zadeyoProduct('/products/fragpunk-novaxware', 'sf=zadeyo'),
};

/** Slugs served by `src/pages/go/[slug].astro` (instant client redirect — no edge 302). */
export const CHECKOUT_BRIDGE_SLUGS = ['main-product', 'cloud-dma', 'hwid-spoofer'];

const bridgePathSet = new Set(CHECKOUT_BRIDGE_SLUGS.map((s) => `/go/${s}/`));

/** Edge / serve redirects for legacy `/go/*` paths only (bridge slugs use static HTML). */
export const CHECKOUT_PATH_REDIRECTS = new Map([
  ['/go/borderlands-3', CHECKOUT_URLS.mainProduct],
  ['/go/borderlands-3/', CHECKOUT_URLS.mainProduct],
  ['/go/dota-2', CHECKOUT_URLS.fragpunk],
  ['/go/dota-2/', CHECKOUT_URLS.fragpunk],
  ['/go/skin-changer', CHECKOUT_URLS.skinChanger],
  ['/go/skin-changer/', CHECKOUT_URLS.skinChanger],
  ['/go/ugc', CHECKOUT_URLS.ugc],
  ['/go/ugc/', CHECKOUT_URLS.ugc],
]);

export function checkoutDestinationForSlug(slug) {
  switch (slug) {
    case 'main-product':
    case 'borderlands-3':
      return CHECKOUT_URLS.mainProduct;
    case 'cloud-dma':
      return CHECKOUT_URLS.cloudDma;
    case 'hwid-spoofer':
      return CHECKOUT_URLS.hwidSpoofer;
    case 'dota-2':
    case 'fragpunk':
      return CHECKOUT_URLS.fragpunk;
    case 'skin-changer':
      return CHECKOUT_URLS.skinChanger;
    case 'ugc':
      return CHECKOUT_URLS.ugc;
    default:
      return null;
  }
}

function mergeSearchParams(destination, search) {
  if (!search || search === '?') return destination;
  const raw = search.startsWith('?') ? search.slice(1) : search;
  if (!raw) return destination;
  const dest = new URL(destination);
  const extra = new URLSearchParams(raw);
  for (const [key, value] of extra) {
    dest.searchParams.set(key, value);
  }
  return dest.toString();
}

export function isCheckoutBridgePath(pathname) {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return bridgePathSet.has(normalized);
}

export function resolveCheckoutPathRedirect(pathname, search = '') {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const withoutTrailing = pathname.replace(/\/$/, '') || '/';

  const fromMap =
    CHECKOUT_PATH_REDIRECTS.get(pathname) ??
    CHECKOUT_PATH_REDIRECTS.get(normalized) ??
    CHECKOUT_PATH_REDIRECTS.get(withoutTrailing);
  if (fromMap) return mergeSearchParams(fromMap, search);

  return null;
}

/** Lines for `public/_redirects` checkout bridges (verify-redirects.mjs). */
export function checkoutRedirectLines() {
  const lines = [];
  for (const [from, to] of CHECKOUT_PATH_REDIRECTS) {
    lines.push(`${from} ${to} 302`);
  }
  return lines;
}