import type { ProductSlide } from './products';
import { PRIMARY_CHECKOUT_PATH } from '../config/checkout';
import type { IconName } from '../components/icons/types';
import { PLACEHOLDER_COPY } from './placeholders';
import { HERO_SHOWCASE_SLIDES } from './showcaseImages';

export interface LandingCatalogProduct {
  slug: string;
  label: string;
  title: string;
  href: string;
  buyUrl: string;
  features: string[];
  more: number;
  icon: IconName;
  badge?: string;
  variant?: 'essential' | 'popular' | 'limited';
}

export const heroSlides: ProductSlide[] = HERO_SHOWCASE_SLIDES;

export const landingProducts: LandingCatalogProduct[] = [
  {
    slug: 'main-product',
    label: 'Core',
    title: PLACEHOLDER_COPY.productName,
    href: PRIMARY_CHECKOUT_PATH,
    buyUrl: PRIMARY_CHECKOUT_PATH,
    variant: 'popular',
    icon: 'coreProduct',
    features: [
      'Soft aim, player ESP, 2D radar, recoil controls, and stream-proof overlay',
      '30-day ($35) and lifetime ($150) options on the pricing page',
      'Checkout via /go/main-product',
      'Windows 10 and 11 64-bit per the requirements guide',
    ],
    more: 0,
  },
  {
    slug: 'cloud-dma',
    label: 'Infrastructure',
    title: 'FragPunk Cloud DMA',
    href: '/cloud-dma/',
    buyUrl: '/go/cloud-dma/',
    variant: 'essential',
    icon: 'dmaHardware',
    features: [
      '$50 lifetime license, billed separately',
      'Single-PC Hyper-V setup',
      'GREENWARD, Static Server, and AWS are extra',
      'Not included in the $35 or $150 package',
    ],
    more: 0,
  },
  {
    slug: 'competitive-variant',
    label: 'Variant',
    title: 'Ranked & custom match modules',
    href: '/features/',
    buyUrl: PRIMARY_CHECKOUT_PATH,
    icon: 'sidebarHwid',
    features: [
      'Same core stack tuned for higher-pressure lobbies',
      'Pair with requirements and Cloud DMA notes before purchase',
      'Feature screenshots on the modules guide',
      'Independent site — vendor terms govern detection risk',
    ],
    more: 0,
  },
];

export const guideCards = [
  {
    title: 'FragPunk cheat features',
    desc: 'Aimbot, player ESP, radar, recoil, and overlay options in one feature list.',
    href: '/features/',
    readLabel: 'Explore all FragPunk cheat features',
  },
  {
    title: 'FragPunk cheats price',
    desc: '30-day access at $35, lifetime at $150, and Cloud DMA listed separately at $50.',
    href: '/fragpunk-cheats-pricing/',
    readLabel: 'FragPunk cheat pricing',
  },
  {
    title: 'FragPunk cheat requirements',
    desc: 'Windows 10 and 11, memory, and the extra virtualization notes for Cloud DMA.',
    href: '/system-requirements/',
    readLabel: 'Check the system requirements',
  },
] as const;