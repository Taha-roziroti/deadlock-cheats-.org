import { checkoutPath } from '../config/checkout';
import { MONTHLY_ACCESS_DAYS } from './productPricing';
import { PLACEHOLDER_COPY } from './placeholders';

export const PUBLISHER_DISCLAIMER =
  'This site is an independent affiliate publisher. It is not operated or endorsed by FragPunk. Cheat software can violate the game terms, and the publisher has reported permanent bans for cheat use. Nothing here promises undetected play.';

export const FEATURE_TOOL_DISCLAIMER =
  'Feature names follow the vendor list. Confirm the current build on checkout. Prices were listed on December 2, 2026 and can change.';

export const CLOUD_DMA_ADDITIONAL_SERVICES = [
  {
    name: 'GREENWARD',
    summary: 'Listed as a separate purchase. It is not included in the $50 Cloud DMA price.',
  },
  {
    name: 'Static Server',
    summary: 'Listed as a required separate purchase alongside Cloud DMA.',
  },
  {
    name: 'AWS',
    summary: 'Listed as a required separate purchase. Budget it with the provider, not inside the $50 line.',
  },
] as const;

export const MAIN_PRODUCT_CHECKOUT = checkoutPath('mainProduct');
export const CLOUD_DMA_CHECKOUT = checkoutPath('cloudDma');
export const HWID_SPOOFER_CHECKOUT = checkoutPath('hwidSpoofer');

export const mainProductOffers = [
  { name: `${PLACEHOLDER_COPY.productName} — 30 days`, priceUsd: 35, url: MAIN_PRODUCT_CHECKOUT },
  { name: `${PLACEHOLDER_COPY.productName} — Lifetime`, priceUsd: 150, url: MAIN_PRODUCT_CHECKOUT },
] as const;

export const faceitVersionOffers = mainProductOffers;

export const cloudDmaOffer = {
  name: 'FragPunk Cloud DMA — Lifetime',
  priceUsd: 50,
  url: CLOUD_DMA_CHECKOUT,
} as const;

export const hwidSpooferOffer = {
  name: 'Utility license (placeholder)',
  priceUsd: 0,
  url: HWID_SPOOFER_CHECKOUT,
} as const;

export const mainProductFeatures = [
  'Placeholder feature bullet one',
  'Placeholder feature bullet two',
  'Placeholder feature bullet three',
  'Placeholder feature bullet four',
  'Placeholder feature bullet five',
  'Windows 10 and Windows 11 64-bit (placeholder)',
] as const;

export const mainProductRequirements = [
  'Client: placeholder launcher notes',
  'OS: Windows 10 or Windows 11 64-bit (placeholder)',
  'Hardware: placeholder RAM and CPU notes',
  'Security: placeholder virtualization notes',
  'Network: stable internet for activation (placeholder)',
] as const;

export const cloudDmaRequirements = [
  'Windows 10 or Windows 11 64-bit with Hyper-V capable edition (placeholder)',
  'CPU virtualization enabled (placeholder)',
  'Hyper-V and firmware checklist (placeholder)',
  'Minimum RAM placeholder',
  'Separate vendor purchases placeholder',
] as const;

export const monthlyPlanCopy = {
  priceUsd: 0,
  durationLabel: `${MONTHLY_ACCESS_DAYS}-day access (TBD)`,
  renewal: 'Monthly preview placeholder — confirm on vendor checkout.',
} as const;

export const lifetimePlanCopy = {
  priceUsd: 0,
  durationLabel: 'Lifetime access (TBD)',
  renewal: 'Lifetime preview placeholder — confirm patch support on vendor SKU.',
} as const;