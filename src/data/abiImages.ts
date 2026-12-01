import type { ProductSlide } from './products';
import { SHOWCASE_SHOTS } from './showcaseImages';

export const ABI_PRIMARY_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const ABI_HERO_SLIDES: ProductSlide[] = SHOWCASE_SHOTS.slice(0, 6).map((s) => ({
  src: s.src,
  alt: s.alt,
  caption: s.caption ?? 'Feature preview',
  captionDesc: s.captionDesc ?? s.alt,
}));

export const ABI_GALLERY = SHOWCASE_SHOTS.map((s) => ({ src: s.src, alt: s.alt }));

/** One unique hero still per guide — must not repeat inline figures on the same URL. */
export const ABI_PAGE_PREVIEW: Record<string, string> = {
  '/features/': SHOWCASE_SHOTS[8]!.src,
  '/fragpunk-cheats-pricing/': SHOWCASE_SHOTS[9]!.src,
  '/cloud-dma/': SHOWCASE_SHOTS[10]!.src,
  '/system-requirements/': SHOWCASE_SHOTS[5]!.src,
  '/faq/': SHOWCASE_SHOTS[7]!.src,
};