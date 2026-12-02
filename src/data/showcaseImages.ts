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
    alt: 'ESP boxes tracking hero health, level, and distance on an Uptown street',
    caption: 'Lane ESP',
    captionDesc: 'Using ESP to track hero health, level, and distance in the fight.',
  },
  {
    src: '/images/showcase/crosshair-target-box.webp',
    alt: 'ESP tracking a boxed hero in the crosshair and another player behind crates',
    caption: 'Target tracking',
    captionDesc: 'Using ESP to track player health and location, including a target behind cover.',
  },
  {
    src: '/images/showcase/inferno-health-radar.webp',
    alt: 'Hero ESP on Inferno with health, abilities, distance, and a radar',
    caption: 'Hero ESP',
    captionDesc: 'Using hero ESP to track health, abilities, distance, and nearby players.',
  },
  {
    src: '/images/showcase/lane-minimap.webp',
    alt: 'Lane map ESP with player markers, team portraits, and soul count',
    caption: 'Lane map',
    captionDesc: 'Using the lane map to track players, your team, and soul count.',
  },
  {
    src: '/images/showcase/guardian-nameplates.webp',
    alt: 'ESP nameplates marking an allied guardian and an enemy guardian',
    caption: 'Guardian ESP',
    captionDesc: 'Using ESP to label allied and enemy guardians before you commit.',
  },
  {
    src: '/images/showcase/doorway-distance-labels.webp',
    alt: 'ESP distance labels on players seen through a doorway',
    caption: 'Distance tracking',
    captionDesc: 'Using ESP to track player distance through doorways and objectives.',
  },
  {
    src: '/images/showcase/enemy-shrine-label.webp',
    alt: 'ESP marking an enemy shrine above the lane map',
    caption: 'Objective ESP',
    captionDesc: 'Using ESP to mark an enemy shrine and follow the lane.',
  },
  {
    src: '/images/showcase/outline-behind-sign.webp',
    alt: 'ESP outline showing a player through a street sign',
    caption: 'See through cover',
    captionDesc: 'Using ESP to spot a player through cover and read the fight around them.',
  },
  {
    src: '/images/showcase/indoor-player-box.webp',
    alt: 'ESP box and health bar on a hero in an indoor fight',
    caption: 'Close-range ESP',
    captionDesc: 'Using ESP to box a hero and track health in a tight fight.',
  },
  {
    src: '/images/showcase/highlighted-street-figures.webp',
    alt: 'Highlighted players with health bars and distance on a city street',
    caption: 'Player highlights',
    captionDesc: 'Using highlights to track player health and distance down the street.',
  },
  {
    src: '/images/showcase/street-objective-minimap.webp',
    alt: 'Match view with an objective, kill feed, and lane map',
    caption: 'Match awareness',
    captionDesc: 'The read the license is for: objectives, the kill feed, and the lane map.',
  },
  {
    src: '/images/showcase/uptown-hero-boxes.webp',
    alt: 'Closer ESP boxes tracking health and distance in the Uptown lane',
    caption: 'Lane tracking',
    captionDesc: 'A closer look at ESP tracking health and distance in the same lane fight.',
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
export const HERO_SECTION_LCP_PRELOAD = '/images/hero/deadlock-hall-1920.webp';
