/** In-game product screenshots (responsive variants via optimize-images.mjs). */

export const SHOWCASE_BASE = '/images/showcase';

export interface ShowcaseShot {
  src: string;
  alt: string;
  caption?: string;
  captionDesc?: string;
}

function shot(
  basename: string,
  alt: string,
  caption: string,
  captionDesc: string,
): ShowcaseShot {
  return {
    src: `${SHOWCASE_BASE}/${basename}.webp`,
    alt,
    caption,
    captionDesc,
  };
}

/** Order fixed — homepage slices reference these indices. */
export const SHOWCASE_SHOTS: ShowcaseShot[] = [
  shot(
    'training-aimbot-scope',
    'FragPunk training range with scoped aim assist FOV and target markers',
    'Training aim assist',
    'Scoped view in the vendor training mode showing FOV rings and enemy indicators.',
  ),
  shot(
    'match-aimbot-fov',
    'Live FragPunk match HUD with aim FOV circle and target line overlay',
    'Match soft aim FOV',
    'Ranked-style HUD with drawn FOV and targeting overlays during a firefight.',
  ),
  shot(
    'match-esp-skeleton',
    'FragPunk ESP skeleton highlight on an enemy through cover',
    'Player skeleton ESP',
    'Skeleton and box-style ESP on an opponent behind geometry.',
  ),
  shot(
    'match-esp-fov-radar',
    'FragPunk mini-map radar with player dots and on-screen FOV ring',
    '2D radar and FOV',
    'Circular radar plus center-screen FOV used for awareness and soft aim.',
  ),
  shot(
    'match-esp-silhouette',
    'FragPunk player ESP silhouettes and health bars in a corridor',
    'Player silhouettes',
    'Full and corner box styles with distance and health in a tight map lane.',
  ),
  shot(
    'match-dark-corridor',
    'Low-light FragPunk corridor with ESP markers on distant players',
    'Dark lane ESP',
    'ESP readable in a dim indoor lane — useful for judging contrast and distance caps.',
  ),
  shot(
    'training-esp-boxes',
    'FragPunk training ground with green ESP boxes around bots',
    'Training ESP boxes',
    'Rectangular ESP on practice targets before you take the build into a match.',
  ),
  shot(
    'training-esp-indicators',
    'FragPunk training scene with damage numbers and ESP status chips',
    'Training hit feedback',
    'On-screen damage and indicator chips shown next to ESP boxes.',
  ),
  shot(
    'match-industrial-hallway',
    'FragPunk industrial hallway during a live round with HUD overlays',
    'Industrial map callout',
    'Typical lane fighting on a metal interior map with full HUD visible.',
  ),
  shot(
    'match-toxic-gas-room',
    'FragPunk bombsite with toxic gas and defensive ESP layout',
    'Site defense ESP',
    'Rotating gas volume on site — radar and ESP still matter for timing pushes.',
  ),
  shot(
    'match-reloading-corridor',
    'FragPunk reload animation in a corridor with teammate ESP tags',
    'Reload and squad ESP',
    'Squad tags and weapon swap mid-round in a choke point.',
  ),
  shot(
    'match-esp-skeleton-close',
    'Close-range FragPunk fight with skeleton ESP on a peeking enemy',
    'Close-range skeleton',
    'Tight angle duel with skeleton lines on the player holding the corner.',
  ),
];

export const HERO_SHOWCASE_SLIDES = SHOWCASE_SHOTS.slice(0, 4).map((s) => ({
  src: s.src,
  alt: s.alt,
  caption: s.caption ?? 'Feature preview',
  captionDesc: s.captionDesc ?? s.alt,
}));

export const PRIMARY_SHOWCASE_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const HERO_SECTION_BACKGROUND = '/images/hero/fragpunk-hero-1920.webp';
export const HERO_SECTION_LCP_PRELOAD = '/images/hero/fragpunk-hero-1920.webp';