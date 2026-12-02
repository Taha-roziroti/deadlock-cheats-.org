/** Consistent alt strings for branded and blog imagery. */

import { PLACEHOLDER_COPY } from '../data/placeholders';

export const SITE_LOGO_ALT = `${PLACEHOLDER_COPY.siteName} logo`;

export const HERO_BACKGROUND_ALT =
  'Deadlock hall with a towering patron behind a glowing figure';

export function blogFeaturedImageAlt(title: string): string {
  const cleaned = title.replace(/\s+/g, ' ').trim();
  return cleaned ? `${cleaned} — featured image placeholder` : 'Blog featured image placeholder';
}