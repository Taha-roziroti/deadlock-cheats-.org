import fs from 'node:fs';
import path from 'node:path';
import { PATH_REDIRECTS } from './redirects.mjs';
import { checkoutRedirectLines } from '../src/config/checkout-redirects.mjs';

/** Keep in sync with src/data/site.ts KEYWORD_REDIRECTS */
const KEYWORD_REDIRECTS = [
  ['/pricing', '/deadlock-cheats-price/'],
  ['/pricing/', '/deadlock-cheats-price/'],
  ['/guides/borderlands-3-cheat-system-requirements', '/system-requirements/'],
  ['/guides/borderlands-3-cheat-system-requirements/', '/system-requirements/'],
  ['/guides/system-requirements', '/system-requirements/'],
  ['/guides/system-requirements/', '/system-requirements/'],
  ['/cloud-dma-setup', '/cloud-dma/'],
  ['/cloud-dma-setup/', '/cloud-dma/'],
  ['/guides/cloud-dma-setup', '/cloud-dma/'],
  ['/guides/cloud-dma-setup/', '/cloud-dma/'],
  ['/cloud-dma-fragpunk', '/cloud-dma/'],
  ['/cloud-dma-fragpunk/', '/cloud-dma/'],
  ['/sitemap-index.xml', '/sitemap.xml'],
  ['/sitemap-0.xml', '/sitemap.xml'],
  ['/dota-2-vac-ban-risk', '/deadlock-cheats-price/'],
  ['/dota-2-vac-ban-risk/', '/deadlock-cheats-price/'],
  ['/dota-2-maphack', '/deadlock-esp/'],
  ['/dota-2-maphack/', '/deadlock-esp/'],
  ['/dota-2-hero-esp', '/deadlock-esp/'],
  ['/dota-2-hero-esp/', '/deadlock-esp/'],
  ['/dota-2-scripts', '/deadlock-esp/'],
  ['/dota-2-scripts/', '/deadlock-esp/'],
  ['/dota-2-cheats-review', '/deadlock-cheats-price/'],
  ['/dota-2-cheats-review/', '/deadlock-cheats-price/'],
  ['/arena-breakout-infinite-esp/', '/deadlock-esp/'],
  ['/arena-breakout-infinite-aimbot/', '/deadlock-aimbot/'],
  ['/arc-raiders-esp/', '/deadlock-esp/'],
  ['/arc-raiders-aimbot/', '/deadlock-aimbot/'],
];

const ASTRO_REDIRECTS = [
  ["'/guides/system-requirements/': '/system-requirements/'", 'legacy system requirements'],
  ["'/guides/borderlands-3-cheat-system-requirements/': '/system-requirements/'", 'borderlands requirements'],
  ["'/guides/cloud-dma-setup/': '/cloud-dma/'", 'legacy cloud dma setup'],
  ["'/cloud-dma-setup/': '/cloud-dma/'", 'cloud dma setup'],
  ["'/cloud-dma-fragpunk/': '/cloud-dma/'", 'fragpunk cloud dma'],
];

const errors = [];

const astroConfig = fs.readFileSync(path.join(process.cwd(), 'astro.config.mjs'), 'utf8');
for (const [snippet, label] of ASTRO_REDIRECTS) {
  if (!astroConfig.includes(snippet)) {
    errors.push(`astro.config.mjs missing ${label}: ${snippet}`);
  }
}
if (astroConfig.includes("'/cloud-dma/':") || astroConfig.includes("'/system-requirements/':")) {
  errors.push('astro.config.mjs must not redirect the canonical /cloud-dma/ or /system-requirements/ pages');
}

for (const [from, to] of KEYWORD_REDIRECTS) {
  const mapped = PATH_REDIRECTS.get(from);
  if (mapped !== to) {
    errors.push(`PATH_REDIRECTS["${from}"] expected "${to}" got "${mapped ?? 'undefined'}"`);
  }
}

const redirectsFile = path.join(process.cwd(), 'public', '_redirects');
if (!fs.existsSync(redirectsFile)) {
  errors.push('public/_redirects missing');
} else {
  const text = fs.readFileSync(redirectsFile, 'utf8');
  for (const [from, to] of KEYWORD_REDIRECTS) {
    if (!text.includes(from) || !text.includes(to)) {
      errors.push(`_redirects missing alias ${from} → ${to}`);
    }
  }

  for (const line of checkoutRedirectLines()) {
    const [from, to] = line.split(/\s+/);
    if (!text.includes(from) || !text.includes(to)) {
      errors.push(`_redirects missing checkout ${from} → ${to}`);
    }
  }

  const seen = new Map();
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const from = line.split(/\s+/)[0];
    seen.set(from, (seen.get(from) ?? 0) + 1);
  }
  for (const [from, count] of seen) {
    if (count > 1) errors.push(`_redirects duplicate rule for ${from} (${count}x)`);
  }
}

if (errors.length) {
  console.error('verify-redirects failed:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log('verify-redirects: OK');