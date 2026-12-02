import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { sitemapSerialize } from './src/config/sitemap.ts';
import { SITE_URL } from './config/site.mjs';
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  redirects: {
    '/pricing/': '/deadlock-cheats-price/',
    '/features/': '/deadlock-esp/',
    '/deadlock-cloud-dma/': '/cloud-dma/',
    '/deadlock-cheat-setup/': '/system-requirements/',
    '/fragpunk-cheats-pricing/': '/deadlock-cheats-price/',
    '/faq/': '/system-requirements/',
    '/contact/': '/support/',
    '/hwid-spoofer/': '/',
    '/blog/': '/',
    '/forum/': '/',
    '/products/fragpunk-cheats/': '/',
    '/cloud-dma-fragpunk/': '/cloud-dma/',
    '/guides/cloud-dma-setup/': '/cloud-dma/',
    '/cloud-dma-setup/': '/cloud-dma/',
    '/guides/system-requirements/': '/system-requirements/',
    '/fragpunk-aimbot/': '/deadlock-aimbot/',
    '/fragpunk-esp/': '/deadlock-esp/',
    '/fragpunk-triggerbot/': '/deadlock-esp/',
    '/fragpunk-competitive/': '/deadlock-esp/',
    '/best-fragpunk-cheats/': '/deadlock-cheats-price/',
    '/overwatch-2-esp/': '/deadlock-esp/',
    '/overwatch-2-aimbot/': '/deadlock-aimbot/',
    '/overwatch-2-triggerbot/': '/deadlock-esp/',
    '/overwatch-2-faceit-cheats/': '/deadlock-esp/',
    '/best-overwatch-2-cheats/': '/deadlock-cheats-price/',
    '/cloud-dma-overwatch-2/': '/cloud-dma/',
    '/arc-raiders-esp/': '/deadlock-esp/',
    '/arc-raiders-aimbot/': '/deadlock-aimbot/',
    '/arc-raiders-account-vs-hardware-ban/': '/system-requirements/',
    '/arena-breakout-infinite-esp/': '/deadlock-esp/',
    '/arena-breakout-infinite-aimbot/': '/deadlock-aimbot/',
    '/dota-2-maphack/': '/deadlock-esp/',
    '/dota-2-hero-esp/': '/deadlock-esp/',
    '/dota-2-scripts/': '/deadlock-esp/',
    '/dota-2-cheats-review/': '/deadlock-cheats-price/',
    '/arena-breakout-infinite-cheats-pricing/': '/deadlock-cheats-price/',
    '/cloud-dma-for-arena-breakout-infinite/': '/cloud-dma/',
    '/arena-breakout-infinite-hwid-spoofer/': '/',
    '/guides/borderlands-3-cheat-system-requirements/': '/system-requirements/',
    '/cheats/': '/',
    '/products/dota-2-cheats/': '/',
    '/products/dota-2-cheats/elite/': '/',
    '/products/dota-2-cheats/utilities/': '/',
    '/cheats/lite/': '/',
    '/cheats/pro/': '/',
    '/cheats/elite/': '/',
    '/cheats/compare/': '/',
    '/dota-2-vac-ban-risk/': '/system-requirements/',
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