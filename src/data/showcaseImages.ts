/** Gameplay stills used by the hero and feature cards. */

export const SHOWCASE_BASE = '/images/showcase';

export interface ShowcaseShot {
  src: string;
  alt: string;
  caption?: string;
  captionDesc?: string;
}

export const SHOWCASE_SHOTS: ShowcaseShot[] = [
  {
    src: '/images/showcase/uptown-hero-boxes.webp',
    alt: 'Hero boxes with health bars and distance labels on an Uptown street',
    caption: 'Hero boxes',
    captionDesc: 'Health bars, level tags, and distance labels during a street fight.',
  },
  {
    src: '/images/showcase/crosshair-target-box.webp',
    alt: 'Green target box inside the crosshair and a red outline behind crates',
    caption: 'Target box',
    captionDesc: 'A boxed hero in the crosshair, with another outline behind cover.',
  },
  {
    src: '/images/showcase/inferno-health-radar.webp',
    alt: 'Inferno box with health, ability icons, and a circular radar',
    caption: 'Hero information',
    captionDesc: 'Name, health fraction, ability icons, and a round radar.',
  },
  {
    src: '/images/showcase/lane-minimap.webp',
    alt: 'Corner lane map with colored markers, team portraits, and a soul count',
    caption: 'Lane map',
    captionDesc: 'A round map of the lanes beside the team row.',
  },
  {
    src: '/images/showcase/guardian-nameplates.webp',
    alt: 'Allied and enemy guardian nameplates above a street',
    caption: 'Guardian labels',
    captionDesc: 'Nameplates for an allied guardian and an enemy guardian.',
  },
  {
    src: '/images/showcase/doorway-distance-labels.webp',
    alt: 'Distance labels on figures seen through a doorway',
    caption: 'Distance labels',
    captionDesc: 'Figures beyond a doorway keep distance readouts.',
  },
  {
    src: '/images/showcase/enemy-shrine-label.webp',
    alt: 'Enemy shrine label above a lane with a corner map',
    caption: 'Objective label',
    captionDesc: 'An enemy shrine marker and the lane map.',
  },
  {
    src: '/images/showcase/outline-behind-sign.webp',
    alt: 'Red silhouette visible through a street sign',
    caption: 'Outline through cover',
    captionDesc: 'A filled outline shows through a sign.',
  },
  {
    src: '/images/showcase/indoor-player-box.webp',
    alt: 'Green box and health bar on a hero near indoor scaffolding',
    caption: 'Indoor box',
    captionDesc: 'One boxed hero and a health bar.',
  },
  {
    src: '/images/showcase/highlighted-street-figures.webp',
    alt: 'Green highlighted figures with health bars on a city street',
    caption: 'Highlighted figures',
    captionDesc: 'Health and distance on highlighted figures.',
  },
  {
    src: '/images/showcase/street-objective-minimap.webp',
    alt: 'Large street objective with a kill banner and corner map',
    caption: 'Street objective',
    captionDesc: 'A large objective, a kill banner, and the corner map.',
  },
  {
    src: '/images/showcase/uptown-hero-boxes.webp',
    alt: 'Close view of hero boxes and health bars in the Uptown lane',
    caption: 'Lane boxes',
    captionDesc: 'Another look at the boxed heroes in the same street fight.',
  },
];

export const HERO_SHOWCASE_SLIDES = SHOWCASE_SHOTS.slice(0, 4).map((s) => ({
  src: s.src,
  alt: s.alt,
  caption: s.caption ?? 'Feature preview',
  captionDesc: s.captionDesc ?? s.alt,
}));

export const PRIMARY_SHOWCASE_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const HERO_SECTION_BACKGROUND = '/images/hero/deadlock-hall.webp';
export const HERO_SECTION_LCP_PRELOAD = HERO_SECTION_BACKGROUND;
