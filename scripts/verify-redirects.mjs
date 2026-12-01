import fs from 'node:fs';
import path from 'node:path';
import { PATH_REDIRECTS } from './redirects.mjs';
import { checkoutRedirectLines } from '../src/config/checkout-redirects.mjs';

/** Keep in sync with src/data/site.ts KEYWORD_REDIRECTS */
const KEYWORD_REDIRECTS = [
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

const errors = [];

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