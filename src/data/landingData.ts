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
    label: 'Deadlock license',
    title: PLACEHOLDER_COPY.productName,
    href: '/',
    buyUrl: PRIMARY_CHECKOUT_PATH,
    variant: 'popular',
    icon: 'coreProduct',
    badge: '$35 / 31 days',
    features: [
      'Hero, lane, and jungle reads on the Deadlock license',
      'Aimbot, last-hit prediction, and auto-dodge',
      '31 days $35 or lifetime $150',
      'Cloud DMA is required and billed separately',
    ],
    more: 0,
  },
  {
    slug: 'cloud-dma',
    label: 'Required add-on',
    title: 'Deadlock Cloud DMA',
    href: '/cloud-dma/',
    buyUrl: '/go/cloud-dma/',
    variant: 'essential',
    icon: 'dmaHardware',
    badge: '$50 lifetime',
    features: [
      'Single-PC Hyper-V setup',
      'Not a second PC or DMA card in this listing',
      'Lifetime $50, separate from the cheat license',
      'Three more services are billed outside this license',
    ],
    more: 0,
  },
];

export const guideCards = [
  {
    title: 'Deadlock aimbot',
    desc: 'Aimbot, last-hit prediction, and auto-dodge, in the words the listing uses. No made-up keybinds.',
    href: '/deadlock-aimbot/',
    readLabel: 'Deadlock aimbot features',
  },
  {
    title: 'Deadlock ESP',
    desc: 'Hero, lane, jungle, soul, and shop reads, and why wallhack is a related word, not a twin feature.',
    href: '/deadlock-esp/',
    readLabel: 'Deadlock ESP features',
  },
  {
    title: 'Deadlock cheat pricing',
    desc: '31 days versus lifetime, kept separate from Cloud DMA and the extra services nobody priced for you.',
    href: '/deadlock-cheats-price/',
    readLabel: 'Deadlock cheat pricing',
  },
  {
    title: 'Cloud DMA',
    desc: 'One PC and Hyper-V. Not a second computer and a DMA card, no matter what the old guides say.',
    href: '/cloud-dma/',
    readLabel: 'Cloud DMA requirements',
  },
  {
    title: 'Setup and requirements',
    desc: 'Windows, security settings, memory, and virtualization. Check them before you follow their installer.',
    href: '/system-requirements/',
    readLabel: 'Deadlock cheat setup requirements',
  },
] as const;