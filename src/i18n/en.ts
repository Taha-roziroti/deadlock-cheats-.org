import type { Translations } from './types';
import { PRIMARY_CHECKOUT_PATH } from '../config/checkout';
import { PRODUCT_BASE, SITE_DOMAIN, SUPPORT_EMAIL } from '../config/site';
import { PLACEHOLDER_COPY } from '../data/placeholders';

/** Product detail routes (distinct from PRODUCT_BASE redirects). */
const catalogBase = '/products/fragpunk-cheats/';

const featureBento = [
  'sm:col-span-2 lg:col-span-12 lg:col-start-1 lg:row-start-1',
  'sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-2',
  'sm:col-span-2 lg:col-span-6 lg:col-start-7 lg:row-start-2',
  'sm:col-span-2 lg:col-span-4 lg:col-start-1 lg:row-start-3',
  'sm:col-span-2 lg:col-span-4 lg:col-start-5 lg:row-start-3',
  'sm:col-span-2 lg:col-span-4 lg:col-start-9 lg:row-start-3',
  'sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-4',
  'sm:col-span-2 lg:col-span-6 lg:col-start-7 lg:row-start-4',
] as const;

function featureShot(
  index: number,
  title: string,
  subtitle: string,
  desc: string,
  bullets: [string, string, string],
  tags: [string, string],
) {
  return { title, subtitle, desc, bullets, tags, bento: featureBento[index]! };
}

export const en: Translations = {
  site: {
    name: PLACEHOLDER_COPY.siteName,
    domain: SITE_DOMAIN,
    title: PLACEHOLDER_COPY.title,
    description: PLACEHOLDER_COPY.subtitle,
    discord: PRIMARY_CHECKOUT_PATH,
  },
  nav: [
    { href: '/features/', label: 'Features' },
    { href: '/fragpunk-cheats-pricing/', label: 'Pricing' },
    { href: '/cloud-dma/', label: 'Cloud DMA' },
    { href: '/system-requirements/', label: 'Requirements' },
    { href: '/faq/', label: 'FAQ' },
  ],
  hero: {
    status: 'Windows 10 and 11',
    eyebrow: PLACEHOLDER_COPY.eyebrow,
    titleLine1: 'FragPunk Cheats for Windows PC',
    titleLine2: 'Aimbot, ESP, radar, and listed access options',
    subtitle: PLACEHOLDER_COPY.subtitle,
    ctaPrimary: PLACEHOLDER_COPY.cta,
    ctaDiscord: 'FragPunk cheat pricing',
    modesLabel: 'Supported clients',
    modes: ['FragPunk (PC)', 'Windows 10/11'],
    metrics: [
      { label: '30 days', strong: '$35' },
      { label: 'Lifetime', strong: '$150' },
      { label: 'Cloud DMA', strong: '$50' },
      { label: 'Market', strong: 'USD' },
    ],
  },
  features: {
    eyebrow: 'Features',
    title: 'What the listed build shows in-game',
    subtitle:
      'Screenshots sit next to each card so you can match soft aim, ESP, radar, and overlay options with real HUD stills from the vendor build.',
    items: [
      featureShot(
        0,
        'Soft aim settings',
        'FOV, smoothing, bones',
        'The listing’s soft aim group covers enable toggles, aim key, FOV ring, smoothing, bone priority, visible check, and teammate filters.',
        ['Adjustable FOV and draw ring', 'Head, chest, or closest bone', 'Visible check and distance cap'],
        ['soft-aim', 'match'],
      ),
      featureShot(
        1,
        'Player ESP',
        'Boxes, skeleton, health',
        'A live match lane read with nameplates and weapon info—use it to picture box styles, skeletons, and health bars together.',
        ['Corner or full box styles', 'Skeleton and head markers', 'Distance and weapon tags'],
        ['esp', 'players'],
      ),
      featureShot(
        2,
        'Site awareness',
        'Radar plus zone reads',
        'Useful when you combine 2D radar markers with site info—gas zones and objective calls stay readable on one frame.',
        ['Player markers on 2D radar', 'Range and zoom sliders', 'Separate from ESP toggles'],
        ['radar', 'objectives'],
      ),
      featureShot(
        3,
        'Squad timing',
        'Reload windows & spacing',
        'Shows how ESP overlays behave during a reload or choke-point fight—handy for judging how busy the HUD gets in scrims.',
        ['Teammate and squad filters', 'Out-of-screen arrows listed', 'Color presets for visible/hidden'],
        ['esp', 'comms'],
      ),
      featureShot(
        4,
        'Close-range ESP',
        'Skeleton at contact range',
        'Tight angles where skeleton ESP matters most—compare this still with the training-range shots on the feature guide.',
        ['Bone highlight at close range', 'Health bars in duels', 'Panic and menu keys listed separately'],
        ['esp', 'close'],
      ),
      featureShot(
        5,
        'Recoil & overlay',
        'Misc settings group',
        'No recoil, no spread, full bright, custom crosshair, and stream-proof overlay live in the miscellaneous section of the vendor list.',
        ['Stream-proof overlay toggle', 'Save and load configs', 'Custom menu and panic keys'],
        ['misc', 'overlay'],
      ),
      featureShot(
        6,
        'Cloud DMA notice',
        'Separate lifetime license',
        'The main listing calls out Cloud DMA for full functionality. That layer is Hyper-V on one PC—not a second rig or DMA card.',
        ['$50 lifetime on its own SKU', 'See the Cloud DMA page', 'GREENWARD / static server extra'],
        ['cloud-dma', 'infra'],
      ),
      featureShot(
        7,
        'Windows compatibility',
        'Security + GPU notes',
        'Windows 10/11 with HVCI, Core Isolation, TPM, and Secure Boot listed as required; 8 GB RAM minimum and dedicated GPU in the FAQ.',
        ['Steam and official client', '64-bit Windows for DMA', 'Requirements article for detail'],
        ['windows', 'security'],
      ),
    ],
  },
  whyUs: {
    eyebrow: 'Why us',
    title: 'What you see before checkout',
    subtitle: 'How this site differs from a bare product listing.',
    usLabel: PLACEHOLDER_COPY.siteName,
    otherLabel: 'Generic listing',
    rows: [
      {
        title: 'Product screenshots',
        desc: 'Hero slider, gallery, and bento cards each use different match stills so one page never repeats the same shot.',
      },
      { title: 'Plan metrics', desc: 'Hero metrics are marked TBD — wire real prices before launch.' },
      { title: 'Indexed guides', desc: 'Guide routes stay in the sitemap with neutral shell copy.' },
      { title: 'Checkout bridges', desc: 'Each SKU can use its own /go/ handoff when URLs are configured.' },
    ],
    metrics: [
      { value: 'TBD', title: 'Plan A', desc: 'Replace with your primary plan label and terms.' },
      { value: 'TBD', title: 'Plan B', desc: 'Replace with your secondary plan label and terms.' },
      { value: 'TBD', title: 'Platform', desc: 'Replace with supported OS or client notes.' },
    ],
  },
  setup: {
    eyebrow: 'Setup',
    titleLead: 'Three steps',
    titleHighlight: 'before install',
    intro: 'Read screenshots and guides, confirm Windows build, then open the checkout bridge that matches your cart.',
    ctaPrimary: 'Compare access cards',
    ctaSecondary: 'Compatibility questions',
    ctaPrimaryHref: '/#products',
    ctaSecondaryHref: '/faq/',
    steps: [
      {
        step: 'Step 1',
        title: 'Check requirements',
        desc: 'Match client, GPU, and OS notes on the Windows compatibility article.',
      },
      {
        step: 'Step 2',
        title: 'Pick a plan',
        desc: 'Compare monthly and lifetime figures in the hero against your budget.',
      },
      {
        step: 'Step 3',
        title: 'Open checkout',
        desc: 'Use the product picker or /go/ bridge, then finish payment on the vendor site.',
      },
    ],
  },
  compatibility: {
    eyebrow: 'Compatibility',
    title: 'Windows and add-ons',
    subtitle: 'Build targets for the listed modules.',
    items: [
      'Windows 10 and 11',
      'FragPunk PC client',
      'Player and loot ESP',
      'Cloud DMA option',
      'HWID utility SKU',
      'Affiliate checkout',
      'Setup articles',
      'Support desk',
    ],
  },
  cheats: {
    eyebrow: 'Tiers',
    title: 'Core plan card',
    subtitle: 'Primary SKU shown on product detail templates.',
    viewAll: 'View tiers',
    explore: 'Explore',
    items: [
      {
        tier: 'Core',
        name: PLACEHOLDER_COPY.productName,
        title: PLACEHOLDER_COPY.productName,
        desc: 'Monthly or lifetime access to the modules documented in the showcase gallery.',
        features: [
          'Player ESP stills on the homepage',
          'Loot radar examples in guides',
          'Checkout via /go/main-product',
          'Windows-only scope',
        ],
        more: 0,
        href: `${catalogBase}elite/`,
        variant: 'popular',
      },
    ],
  },
  products: {
    eyebrow: 'Utilities',
    title: 'Plans and add-ons',
    subtitle: 'Main FragPunk access, priced separately from Cloud DMA.',
    viewAll: 'View utilities',
    get: 'Get',
    explore: 'Explore',
    items: [
      {
        category: 'Core',
        title: PLACEHOLDER_COPY.productName,
        subtitle: '30 days or lifetime',
        desc: 'The main FragPunk package. Cloud DMA is not included in this price.',
        features: [
          '$35 for 30 days',
          '$150 lifetime',
          'Aimbot, ESP, radar, and recoil controls',
          'Checkout asks which product you want',
        ],
        more: 0,
        href: PRIMARY_CHECKOUT_PATH,
      },
      {
        category: 'Add-on',
        title: 'Cloud DMA',
        subtitle: 'Single-PC Hyper-V',
        desc: 'Separate $50 lifetime license. GREENWARD, Static Server, and AWS are extra.',
        features: [
          '$50 lifetime license only',
          'No second PC and no DMA box in this listing',
          '8 GB RAM minimum, 16 GB recommended',
          'Direct checkout from the Cloud DMA page',
        ],
        more: 0,
        href: '/cloud-dma/',
      },
    ],
  },
  blog: {
    eyebrow: 'Blog',
    title: 'Field notes',
    subtitle: 'Articles appear here when you add posts in src/data/blog/posts.ts.',
    latestTitle: 'Latest articles',
    latestSubtitle: 'Filters and sort controls remain functional.',
    filterAll: 'All',
    sortLabel: 'Sort',
    sortNewest: 'Newest',
    sortOldest: 'Oldest',
    sortShortRead: 'Short read',
    sortLongRead: 'Long read',
    emptyFilter: 'No articles yet.',
    viewAll: 'View blog',
    read: 'Read',
    items: [],
  },
  toolkit: {
    eyebrow: 'Toolkit',
    title: 'Module groups',
    subtitle: 'Grouped settings panels for future articles.',
    items: [
      { num: '01', label: 'ESP', title: 'Visibility filters', desc: 'Distance caps, team colors, and bone toggles in vendor docs.' },
      { num: '02', label: 'Loot', title: 'Category colors', desc: 'Container dots, drones, and small items called out separately.' },
      { num: '03', label: 'Menu', title: 'HUD density', desc: 'Inventory layout captured in the loadout still.' },
    ],
  },
  workflow: {
    eyebrow: 'Workflow',
    badge: '4 steps',
    titleBefore: 'From review to',
    titleHighlight: 'checkout',
    subtitle: 'A typical path from first visit to paid access on this site.',
    ctaLabel: 'View plans',
    ctaHref: '/#products',
    ctaSecondary: 'Read the update FAQ',
    ctaSecondaryHref: '/faq/',
    items: [
      {
        num: '01',
        phase: 'Review',
        title: 'Study screenshots',
        desc: 'Walk the hero slider and feature cards to see ESP, loot, and menu UI.',
      },
      {
        num: '02',
        phase: 'Compare',
        title: 'Read guides',
        desc: 'Open loot ESP, player ESP, and review routes linked from the nav.',
      },
      {
        num: '03',
        phase: 'Decide',
        title: 'Choose an access period',
        desc: 'Note monthly, lifetime, and add-on paths in the products row.',
      },
      {
        num: '04',
        phase: 'Pay',
        title: 'Use checkout',
        desc: 'Launch the matching /go/ bridge and finish on the vendor page.',
      },
    ],
  },
  fieldNotes: {
    eyebrow: 'Notes',
    title: 'Publisher notes',
    items: [
      { num: '01', title: 'Independence', desc: 'Not affiliated with the game publisher; your product is named descriptively.' },
      { num: '02', title: 'Pricing', desc: 'Hero metrics show list prices—confirm totals on checkout.' },
      { num: '03', title: 'Risk', desc: 'Third-party software may violate client terms; read the review page before paying.' },
    ],
  },
  support: {
    eyebrow: 'Support',
    title: 'Help before and after checkout',
    subtitle: 'Self-service links first, then email for order-specific issues.',
    channels: [
      {
        icon: 'users',
        title: 'Checkout hub',
        desc: 'Pick core, Cloud DMA, or HWID before the vendor handoff.',
        linkLabel: 'Open checkout hub',
        href: PRIMARY_CHECKOUT_PATH,
      },
      {
        icon: 'headphones',
        title: 'Email',
        desc: 'Order email, receipts, and license delivery questions.',
        linkLabel: SUPPORT_EMAIL,
        href: `mailto:${SUPPORT_EMAIL}`,
      },
      {
        icon: 'navFaq',
        title: 'FAQ',
        desc: 'Plans, bridges, and Windows requirements in one list.',
        linkLabel: 'View FAQ',
        href: '/faq/',
      },
      {
        icon: 'clock',
        title: 'Guides',
        desc: 'DMA setup and PC requirements before you install.',
        linkLabel: 'Open setup guide',
        href: '/guides/cloud-dma-setup/',
      },
    ],
    ticketTitle: 'Include in tickets',
    ticketItems: [
      { title: 'Order email', desc: 'The address used at checkout and any receipt ID you received.' },
      { title: 'Product name', desc: 'Core license, Cloud DMA, or HWID utility as shown on your invoice.' },
      { title: 'Windows build', desc: 'OS version, client install path, and a short description of the error text.' },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Common pre-purchase questions',
    subtitle: 'Short answers; the full list lives on the FAQ route.',
    items: [
      {
        num: '01',
        q: 'Where do I start?',
        a: 'Open the feature review, then compare loot and player ESP guides before checkout.',
      },
      {
        num: '02',
        q: 'How do prices work?',
        a: 'Hero metrics show TBD plan labels—confirm the live total on the vendor page before launch.',
      },
      {
        num: '03',
        q: 'What PC do I need?',
        a: 'Use the Windows compatibility checklist for client, OS, and GPU notes.',
      },
    ],
  },
  footer: {
    explore: 'Explore',
    tagline: `Independent product guides, image slots, and checkout paths on ${SITE_DOMAIN}.`,
    exploreLinks: [
      { href: '/features/', label: 'Features', ariaLabel: 'Explore all FragPunk cheat features' },
      { href: '/fragpunk-cheats-pricing/', label: 'Pricing', ariaLabel: 'FragPunk cheat pricing' },
      { href: '/cloud-dma/', label: 'Cloud DMA', ariaLabel: 'FragPunk Cloud DMA' },
      { href: '/system-requirements/', label: 'Requirements', ariaLabel: 'Check the system requirements' },
      { href: '/faq/', label: 'FAQ', ariaLabel: 'FragPunk cheat updates and FAQ' },
    ],
    support: 'Support',
    legal: 'Legal',
    privacy: 'Privacy',
    terms: 'Terms',
    about: 'About',
  },
  legalPages: {
    about: {
      title: 'About FragPunk Cheat',
      description: `Who publishes ${SITE_DOMAIN}, how we test screenshots, and how affiliate checkout works.`,
      sections: [
        {
          heading: 'Publisher',
          paragraphs: [
            `${PLACEHOLDER_COPY.siteName} is an independent editorial site. We document your product ESP, aim modules, and ban-risk context with dated screenshots—not developer patches or private binaries.`,
            'We are not endorsed by the game publisher or any anti-cheat vendor. Vendor licenses ship only after you finish payment on the affiliate checkout bridge.',
          ],
        },
        {
          heading: 'What we publish',
          paragraphs: [
            'Money pages cover ESP overlays, aimbot controls, and plan tables tied to the same showcase set as the homepage hero.',
            'Support articles explain Windows builds, DMA add-ons when verified, and the difference between account and hardware enforcement.',
          ],
        },
        {
          heading: 'How we earn',
          paragraphs: [
            'Some checkout links are partner URLs. Commissions do not change list prices on the vendor page.',
            'Checkout bridges under /go/ are excluded from search indexing so crawlers focus on guides, not interim redirect HTML.',
          ],
        },
        {
          heading: 'Proof we show shoppers',
          paragraphs: [
            'Each module page links to full-resolution stills with alt text describing what is visible—distance readouts, loot filters, menu tabs, and indoor breach lighting.',
            'We list monthly and lifetime figures in the hero (TBD / TBD) as previews; the vendor checkout shows the binding USD total.',
            'When the game publisher ships a lighting or UI change, we replace stills and adjust copy instead of leaving outdated claims live.',
          ],
        },
        {
          heading: 'How guides stay independent',
          paragraphs: [
            'Navigation order follows shopper intent—ESP, aim, bans, requirements—not partner payouts.',
            'We do not accept payment to reorder feature lists or hide risk notes on the ban primer.',
            'Negative experiences belong in vendor reviews; we document what screenshots show on our rigs, not live detection telemetry.',
          ],
        },
        {
          heading: 'Contact and corrections',
          paragraphs: [
            'Use the contact page to report broken links, wrong plan copy, or accessibility issues on money URLs.',
            'License resends, HWID resets, and refunds stay with the vendor inbox printed on your receipt.',
          ],
        },
        {
          heading: 'United States shoppers',
          paragraphs: [
            'Copy targets PC players researching modules in English. Prices preview in USD; tax lines appear on the vendor cart based on your billing address.',
            'Checkout labeling on guides targets US readers; international shoppers should still read vendor terms in their jurisdiction.',
            'Support hours follow US business-day patterns even though vendors may answer globally.',
          ],
        },
        {
          heading: 'Publisher identity',
          paragraphs: [
            `About ${PLACEHOLDER_COPY.siteName} documents who publishes ${SITE_DOMAIN}, how we earn from affiliate checkout, and which modules we screenshot on test rigs.`,
            'We are a publisher of independent product guides—not a game studio, anti-cheat vendor, or license reseller.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Privacy policy',
      description: `How ${SITE_DOMAIN} handles analytics, email, and checkout referrals.`,
      sections: [
        {
          heading: 'Data collection',
          paragraphs: [
            'Anonymous analytics may record page views, referrers, and device class so we know which guides load on phones versus desktops.',
            'Support email collects only what you send: address, subject, body, and attachments you choose to include.',
            `Checkout partners receive order data when you complete payment on their site; we do not store full card numbers on ${SITE_DOMAIN}.`,
          ],
        },
        {
          heading: 'Cookies and affiliate bridges',
          paragraphs: [
            'Cookie and analytics behavior is described in the on-page notice linked from the footer.',
            'Clicking checkout bridges may set third-party cookies on the vendor or affiliate domain; those partners publish their own retention schedules.',
            'We do not sell mailing lists built from support tickets or comment forms.',
          ],
        },
        {
          heading: 'Proof assets and screenshots',
          paragraphs: [
            'Showcase images under /images/showcase/ are static files with descriptive alt text; we do not embed tracking pixels inside those files.',
            'If you email a screenshot for a correction, we may store it temporarily to verify a module label before deleting the attachment.',
          ],
        },
        {
          heading: 'Plan previews versus checkout',
          paragraphs: [
            'Homepage copy may cite TBD monthly or TBD lifetime figures as budgeting previews only.',
            'Payment instruments, billing ZIP, and tax lines are collected on the vendor cart, not on this domain.',
          ],
        },
        {
          heading: 'Your choices',
          paragraphs: [
            'Use a direct vendor URL instead of affiliate links if you prefer not to attribute the sale.',
            'Browser extensions and DNS filters can block analytics scripts; core guide pages remain readable without them.',
            `Email support@${SITE_DOMAIN} to request deletion of a message you sent by mistake, subject to backup retention limits.`,
          ],
        },
        {
          heading: 'Children and regional notices',
          paragraphs: [
            'This site targets adult PC shoppers researching your product modules.',
            'Visitors outside the United States should read vendor privacy policies in their jurisdiction before checkout.',
          ],
        },
        {
          heading: 'FAQ-style retention',
          paragraphs: [
            'Server logs for analytics are aggregated; we do not tie anonymous page views to checkout receipts on this domain.',
            'Email threads may be kept until the correction is shipped or until you ask for deletion, whichever comes first.',
            'Affiliate partners may retain order IDs longer than we keep support mail—see their privacy addendum after you pay.',
          ],
        },
        {
          heading: 'Checkout proof we do not store',
          paragraphs: [
            `We do not cache card numbers, CVV codes, or vendor passwords on ${SITE_DOMAIN} servers.`,
            'Screenshot attachments you email for corrections are deleted after the guide is updated unless you ask us to retain them for an open ticket.',
          ],
        },
      ],
    },
    terms: {
      title: 'Terms of service',
      description: `Purchase rules and limitations for visitors on ${SITE_DOMAIN}.`,
      sections: [
        {
          heading: 'Agreement',
          paragraphs: [
            'Software is licensed by the vendor you pay; this site does not deliver binaries itself.',
            'You are responsible for complying with the game client terms in your region.',
            'Guides describe modules we screenshot on test rigs; vendor builds may differ after patches.',
          ],
        },
        {
          heading: 'Offers shown in copy',
          paragraphs: [
            'Plan previews such as TBD monthly or TBD lifetime are not binding quotes until the vendor cart displays the total.',
            'Optional DMA or HWID utilities bill separately when listed in your cart; refunds follow that SKU’s vendor policy.',
          ],
        },
        {
          heading: 'Refunds and chargebacks',
          paragraphs: [
            'Refund requests follow the vendor policy tied to your checkout receipt.',
            'Opening a chargeback while a vendor ticket is active may pause license access until the dispute closes.',
          ],
        },
        {
          heading: 'Acceptable use of guides',
          paragraphs: [
            'Do not scrape automated traffic through checkout bridges in ways that mimic fraud checks.',
            `Do not imply ${SITE_DOMAIN} endorses ban evasion; read the support article for enforcement facts.`,
          ],
        },
        {
          heading: 'Warranty disclaimer',
          paragraphs: [
            'We provide guides “as is” without uptime guarantees for affiliate links or screenshot freshness.',
            'Detection risk remains with the vendor and your gameplay choices; we do not guarantee undetected play.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [
            'Questions about these terms go to the contact page; order disputes stay with the vendor named on your receipt.',
          ],
        },
        {
          heading: 'Plan proof on guides',
          paragraphs: [
            'Money pages show monthly and lifetime previews tied to showcase stills; they are not invoices.',
            'Optional DMA or HWID SKUs carry separate refund windows—read the cart line before you pay.',
          ],
        },
        {
          heading: 'FAQ-style limitations',
          paragraphs: [
            'We do not guarantee feature parity after game patches; vendor changelogs override guide copy.',
            'Screenshot proof documents a test session—it is not a warranty of future detection status.',
          ],
        },
        {
          heading: 'Offers referenced in guides',
          paragraphs: [
            'Preview prices such as TBD monthly or TBD lifetime appear in hero and FAQ copy only.',
            'Coupons, bundles, and regional tax are applied on the vendor cart—the figures here are not invoices.',
            'Optional SKUs (DMA, HWID utilities) are governed by the refund paragraph on that line item.',
          ],
        },
        {
          heading: 'Proof limits',
          paragraphs: [
            'Guide screenshots are editorial samples; they are not a service-level agreement for features or uptime.',
            'We may remove outdated claims within guides when vendor changelogs contradict them, without notice on redirect-only URLs.',
          ],
        },
        {
          heading: 'FAQ on subscriptions',
          paragraphs: [
            'Monthly previews bill every 31 days unless your receipt states a different renewal cadence.',
            'Lifetime previews still require vendor-defined patch support windows—read the SKU footnotes before you treat “lifetime” as perpetual updates.',
          ],
        },
      ],
    },
    support: {
      title: 'Support',
      description: `Contact and setup help for ${SITE_DOMAIN} visitors.`,
    },
  },
  ui: {
    skipLink: 'Skip to main content',
    browseCheats: PLACEHOLDER_COPY.cta,
    browseCheatsMobile: PLACEHOLDER_COPY.cta,
    homeAria: `${PLACEHOLDER_COPY.siteName} site header`,
    checkoutAria: PLACEHOLDER_COPY.cta,
    discordAria: 'Community link',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
};