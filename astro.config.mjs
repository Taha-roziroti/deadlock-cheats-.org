import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { sitemapSerialize } from './src/config/sitemap.ts';
import { SITE_URL } from './config/site.mjs';
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  redirects: {
    '/pricing/': '/fragpunk-cheats-pricing/',
    '/cloud-dma-fragpunk/': '/cloud-dma/',
    '/guides/cloud-dma-setup/': '/cloud-dma/',
    '/cloud-dma-setup/': '/cloud-dma/',
    '/guides/system-requirements/': '/system-requirements/',
    '/hwid-spoofer/': '/',
    '/products/fragpunk-cheats/hwid-spoofer/': '/',
    '/fragpunk-aimbot/': '/features/',
    '/fragpunk-esp/': '/features/',
    '/fragpunk-triggerbot/': '/features/',
    '/fragpunk-competitive/': '/features/',
    '/best-fragpunk-cheats/': '/fragpunk-cheats-pricing/',
    '/overwatch-2-esp/': '/features/',
    '/overwatch-2-aimbot/': '/features/',
    '/overwatch-2-triggerbot/': '/features/',
    '/overwatch-2-faceit-cheats/': '/features/',
    '/best-overwatch-2-cheats/': '/fragpunk-cheats-pricing/',
    '/cloud-dma-overwatch-2/': '/cloud-dma/',
    '/arc-raiders-esp/': '/features/',
    '/arc-raiders-aimbot/': '/features/',
    '/arc-raiders-account-vs-hardware-ban/': '/faq/',
    '/arena-breakout-infinite-esp/': '/features/',
    '/arena-breakout-infinite-aimbot/': '/features/',
    '/dota-2-maphack/': '/features/',
    '/dota-2-hero-esp/': '/features/',
    '/dota-2-scripts/': '/features/',
    '/dota-2-cheats-review/': '/fragpunk-cheats-pricing/',
    '/arena-breakout-infinite-cheats-pricing/': '/fragpunk-cheats-pricing/',
    '/cloud-dma-for-arena-breakout-infinite/': '/cloud-dma/',
    '/arena-breakout-infinite-hwid-spoofer/': '/',
    '/guides/borderlands-3-cheat-system-requirements/': '/system-requirements/',
    '/cheats/': '/',
    '/products/dota-2-cheats/': '/products/fragpunk-cheats/',
    '/products/dota-2-cheats/elite/': '/products/fragpunk-cheats/',
    '/products/dota-2-cheats/utilities/': '/products/fragpunk-cheats/utilities/',
    '/cheats/lite/': '/',
    '/cheats/pro/': '/',
    '/cheats/elite/': '/',
    '/cheats/compare/': '/features/',
    '/dota-2-vac-ban-risk/': '/faq/',
    '/affiliate-disclosure/': '/about/',
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  devToolbar: {
    enabled: false,
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/go/'),
      serialize: sitemapSerialize,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        ignored: ['**/unslop/**'],
      },
    },
    build: {
      cssMinify: true,
      minify: 'esbuild',
      target: 'es2022',
      modulePreload: { polyfill: false },
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/gsap')) return 'vendor-gsap';
            if (id.includes('node_modules/lenis')) return 'vendor-lenis';
          },
        },
      },
    },
  },
  build: {
    /** External CSS when large — better cache reuse than inlining on every HTML file. */
    inlineStylesheets: 'auto',
  },
});