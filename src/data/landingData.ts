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
      'Hero ESP, lane creep ESP, and jungle camp timers',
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
      'GREENWARD, Static Server, and AWS are extra',
    ],
    more: 0,
  },
];

export const guideCards = [
  {
    title: 'Deadlock aimbot',
    desc: 'What the listing actually says about aimbot, last-hit prediction, and auto-dodge, without invented keybinds.',
    href: '/deadlock-aimbot/',
    readLabel: 'Deadlock aimbot features',
  },
  {
    title: 'Deadlock ESP',
    desc: 'Hero, lane, jungle, soul, and shop reads, plus how wallhack is used as a related phrase.',
    href: '/deadlock-esp/',
    readLabel: 'Deadlock ESP features',
  },
  {
    title: 'Deadlock cheat pricing',
    desc: '31-day and lifetime figures, kept separate from the Cloud DMA license and unnamed extra services.',
    href: '/deadlock-cheats-price/',
    readLabel: 'Deadlock cheat pricing',
  },
  {
    title: 'Cloud DMA',
    desc: 'Why the listing requires a single-PC Hyper-V layer instead of a second computer and a DMA card.',
    href: '/cloud-dma/',
    readLabel: 'Cloud DMA requirements',
  },
  {
    title: 'Setup and requirements',
    desc: 'Windows, security features, memory, and virtualization checks before you follow the supplier installer.',
    href: '/system-requirements/',
    readLabel: 'Deadlock cheat setup requirements',
  },
] as const;