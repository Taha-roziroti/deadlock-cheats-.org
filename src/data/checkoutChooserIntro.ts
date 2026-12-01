/** Unique chooser copy per route — avoids duplicate paragraphs across money pages in verify-unique-copy. */

const DEFAULT =
  'Pick a license below. Affiliate checkout opens on the next step after you confirm the product.';

export const CHECKOUT_CHOOSER_INTRO: Record<string, string> = {
  '/features/':
    'Use this chooser when you already know which FragPunk tier fits your playstyle. Compare aim and ESP sections above, then start checkout for the main package or Cloud DMA.',
  '/fragpunk-cheats-pricing/':
    'Pricing on this page is informational until you select a SKU. Choose the main FragPunk build or Cloud DMA here; the HWID utility is not linked to this game on the vendor listing.',
  '/system-requirements/':
    'Requirements cover Windows build and hardware only. Once your PC matches the checklist, pick the same product line you intend to run so the checkout panel matches your cart.',
  '/faq/':
    'Answers above explain compatibility and billing. When you are ready to buy, select the main product or Cloud DMA below—support topics stay separate from the affiliate checkout flow.',
};

export function checkoutChooserIntroForSlug(slug: string): string {
  return CHECKOUT_CHOOSER_INTRO[slug] ?? DEFAULT;
}

export const GO_CHECKOUT_INTRO =
  'This hub is for deep links and support hand-offs. Choose the main FragPunk package, Cloud DMA, or other listed SKU, then continue to the vendor checkout.';