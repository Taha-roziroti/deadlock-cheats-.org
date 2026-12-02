/**
 * Listed prices copied from the Zadeyo product pages (duration is chosen there, not here).
 * Deadlock: 31 days $35, lifetime $150.
 * Cloud DMA: lifetime $50.
 * HWID spoofer: 31 days $50, lifetime $150.
 */

export const MONTHLY_ACCESS_DAYS = 31;

export type ProductPlanId = 'monthly' | 'lifetime' | 'onetime';

export interface ListedPrice {
  label: string;
  priceUsd: number;
}

export const LISTED_PRODUCT_PRICES: Record<string, ListedPrice[]> = {
  'main-product': [
    { label: '31 days', priceUsd: 35 },
    { label: 'Lifetime', priceUsd: 150 },
  ],
  'cloud-dma': [{ label: 'Lifetime', priceUsd: 50 }],
  'hwid-spoofer': [
    { label: '31 days', priceUsd: 50 },
    { label: 'Lifetime', priceUsd: 150 },
  ],
};

export interface ProductPlan {
  id: ProductPlanId;
  label: string;
  priceUsd: number;
  priceNote: string;
}

export function listedPrices(productSlug: string): ListedPrice[] {
  return LISTED_PRODUCT_PRICES[productSlug] ?? LISTED_PRODUCT_PRICES['main-product']!;
}

export function fromPriceUsd(productSlug: string): number {
  const rows = listedPrices(productSlug);
  return Math.min(...rows.map((row) => row.priceUsd));
}

export function priceSummary(productSlug: string): string {
  return listedPrices(productSlug)
    .map((row) => `${row.label} $${row.priceUsd}`)
    .join(' · ');
}

export function formatPlanPrice(usd: number): string {
  return `$${usd}`;
}

/** Display-only. Buy buttons must not append a plan query — Zadeyo owns duration. */
export function getProductPlans(productSlug: string): ProductPlan[] {
  return listedPrices(productSlug).map((row) => ({
    id: row.label.toLowerCase().includes('life') ? 'lifetime' : 'monthly',
    label: row.label,
    priceUsd: row.priceUsd,
    priceNote: 'USD · chosen on checkout',
  }));
}
