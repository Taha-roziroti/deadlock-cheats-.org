/**
 * Central titles/descriptions (mirrors content/pages frontmatter).
 * Length targets: title ≤60 chars, description ≤155 chars (verify-seo.mjs).
 */

export interface PageSeoEntry {
  title: string;
  description: string;
}

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'FragPunk Cheats for PC | Features & Access',
    description:
      'Explore the FragPunk cheat feature set, PC requirements, and current access options. Review the details and view the available offer.',
  },
  '/fragpunk-cheats-pricing/': {
    title: 'FragPunk Cheats Price | Monthly & Lifetime',
    description:
      'Compare the 30-day and lifetime FragPunk cheat options, plus the separate Cloud DMA cost. Check current pricing before you buy.',
  },
  '/features/': {
    title: 'FragPunk Cheat Features | Aimbot, ESP & Radar',
    description:
      'See how the FragPunk aimbot, player ESP, 2D radar, recoil settings, and overlay options are presented. Review the full feature list.',
  },
  '/cloud-dma/': {
    title: 'FragPunk Cloud DMA | Setup & Requirements',
    description:
      'See what Cloud DMA does for FragPunk, its single-PC Hyper-V setup, required components, and current listed price. Check compatibility first.',
  },
  '/system-requirements/': {
    title: 'FragPunk Cheat Requirements | Windows 10 & 11',
    description:
      'Check the listed Windows 10/11, security, virtualization, and memory requirements for the FragPunk product before purchase.',
  },
  '/fragpunk-aimbot/': {
    title: 'Fragpunk Aimbot | Placeholder Feature Page',
    description:
      'Placeholder aimbot route for Fragpunk. Add listed settings, screenshots, and checkout context before launch.',
  },
  '/fragpunk-esp/': {
    title: 'Fragpunk ESP | Placeholder Feature Page',
    description:
      'Placeholder ESP route for Fragpunk. Add overlay details, screenshot slots, and requirements before launch.',
  },
  '/fragpunk-triggerbot/': {
    title: 'Fragpunk Triggerbot | Placeholder Feature Page',
    description:
      'Placeholder triggerbot route for Fragpunk. Replace with real module copy and imagery when ready.',
  },
  '/fragpunk-competitive/': {
    title: 'Fragpunk Competitive | Placeholder Variant Page',
    description:
      'Placeholder competitive or ranked variant page for Fragpunk listings. Add vendor notes and imagery later.',
  },
  '/best-fragpunk-cheats/': {
    title: 'Best Fragpunk Cheats | Placeholder Compare Page',
    description:
      'Placeholder comparison page for Fragpunk plans and modules. Add tables, screenshots, and pricing before launch.',
  },
  '/cloud-dma-fragpunk/': {
    title: 'Cloud DMA for Fragpunk | Placeholder Setup Page',
    description:
      'Placeholder Cloud DMA guide for Fragpunk. Document Hyper-V requirements and add diagrams when ready.',
  },
  '/faq/': {
    title: 'FragPunk Cheat Updates & FAQ | Support',
    description:
      'Find answers about FragPunk cheat updates, supported clients, setup questions, requirements, and where to get product support.',
  },
  '/support/': {
    title: 'FragPunk Cheat Support | Orders & Setup Help',
    description:
      'Get help with FragPunk checkout links, Cloud DMA setup context, Windows requirements, and where to contact the vendor after purchase.',
  },
  '/about/': {
    title: 'About FragPunk Cheat | Guides & Affiliate Disclosure',
    description:
      'Learn who publishes FragPunk cheat guides on this domain, how showcase screenshots are used, and how affiliate checkout bridges work.',
  },
  '/guides/system-requirements/': {
    title: 'Fragpunk PC Requirements | Placeholder',
    description:
      'Placeholder Windows checklist for Fragpunk modules. Add CPU, RAM, and GPU notes before launch.',
  },
  '/guides/cloud-dma-setup/': {
    title: 'Cloud DMA Setup Guide | Placeholder',
    description:
      'Legacy setup route — see Cloud DMA for Fragpunk for current infrastructure placeholders.',
  },
  '/privacy/': {
    title: 'Privacy Policy | FragPunk Cheat Site Data Use',
    description:
      'How fragpunk-cheat.com uses analytics, support email, cookies on affiliate checkout, and static showcase images. Vendor carts have separate policies.',
  },
  '/terms/': {
    title: 'Terms of Service | FragPunk Cheat Site Guides',
    description:
      'Terms for using FragPunk product guides and affiliate checkout on this domain. Binding license and refund rules apply on the vendor checkout page.',
  },
  '/contact/': {
    title: 'Contact Fragpunk Cheat Support | Placeholder',
    description:
      'Placeholder contact page for Fragpunk order questions and setup help before vendor checkout.',
  },
  '/blog/': {
    title: 'Fragpunk Cheat Blog | Placeholder',
    description:
      'Blog shell for Fragpunk editorial notes. Posts appear when you add entries in src/data/blog/posts.ts.',
  },
  '/forum/': {
    title: 'Fragpunk Cheat Forum | Placeholder',
    description:
      'Forum shell with placeholder threads. Replace with real Fragpunk community topics when you launch.',
  },
  '/products/fragpunk-cheats/': {
    title: 'Fragpunk Products | Placeholder Catalog',
    description:
      'Placeholder catalog for Fragpunk tiers and utilities. Wire SKUs, checkout bridges, and screenshots before launch.',
  },
  '/products/fragpunk-cheats/utilities/': {
    title: 'Fragpunk Utilities | Placeholder Compare',
    description:
      'Placeholder utility comparison for HWID and add-on SKUs. Add Fragpunk use cases before launch.',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}