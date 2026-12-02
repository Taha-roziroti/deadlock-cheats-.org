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
    { href: '/deadlock-aimbot/', label: 'Aimbot' },
    { href: '/deadlock-esp/', label: 'ESP' },
    { href: '/deadlock-cheats-price/', label: 'Pricing' },
    { href: '/cloud-dma/', label: 'Cloud DMA' },
    { href: '/system-requirements/', label: 'Setup' },
  ],
  hero: {
    status: 'Windows 10 and 11',
    eyebrow: PLACEHOLDER_COPY.eyebrow,
    titleLine1: 'Deadlock Cheats for Competitive',
    titleLine2: 'Deadlock Gameplay',
    subtitle: PLACEHOLDER_COPY.subtitle,
    ctaPrimary: PLACEHOLDER_COPY.cta,
    ctaDiscord: 'Deadlock cheat pricing',
    modesLabel: 'Listed requirements',
    modes: ['Deadlock on PC', 'Cloud DMA for full use'],
    metrics: [
      { label: '31 days', strong: '$35' },
      { label: 'Lifetime', strong: '$150' },
      { label: 'Cloud DMA', strong: '$50' },
      { label: 'Checked', strong: 'Dec 2' },
    ],
  },
  features: {
    eyebrow: 'Features',
    title: 'Deadlock Cheat Features at a Glance',
    subtitle:
      'These cards follow the supplier listing. They are not a promise that every object is drawn through walls, and they do not add settings the vendor page does not name.',
    items: [
      featureShot(
        0,
        'Hero ESP',
        'Roles and abilities',
        'The listing names hero ESP that includes role and ability information. It does not publish a separate wallhack toggle on this site.',
        ['Role and ability labels', 'Listed with the ESP group', 'Details stay on the vendor page'],
        ['esp', 'heroes'],
      ),
      featureShot(
        1,
        'Lane and jungle info',
        'Creeps and camp timers',
        'Lane creep ESP and jungle camp timers are named as their own Deadlock reads, separate from hero boxes.',
        ['Lane creep ESP', 'Jungle camp timers', 'Not the same as hero ESP'],
        ['esp', 'map'],
      ),
      featureShot(
        2,
        'Ultimates and items',
        'Tracking and builds',
        'Ultimate ability tracking and item build recommendations are listed. This page does not add extra build logic.',
        ['Ultimate tracker', 'Item build notes', 'Confirm on the product page'],
        ['esp', 'items'],
      ),
      featureShot(
        3,
        'Aim-related tools',
        'Last-hit and dodge',
        'The listing pairs an aimbot with last-hit prediction and auto-dodge for skillshots. Keybinds are not documented here.',
        ['Aimbot is listed', 'Last-hit prediction', 'Auto-dodge skillshots'],
        ['aim', 'lane'],
      ),
      featureShot(
        4,
        'Map objects',
        'Ziplines and guardians',
        'Zipline and guardian ESP is a listed map read. It is not a claim that every prop is drawn through geometry.',
        ['Zipline ESP', 'Guardian ESP', 'Scoped to named objects'],
        ['esp', 'map'],
      ),
      featureShot(
        5,
        'Souls and shop',
        'Orb and shop reads',
        'Soul orb tracking and shop ESP are listed separately from hero information.',
        ['Soul orb tracking', 'Shop ESP', 'See the ESP guide for the split'],
        ['esp', 'economy'],
      ),
      featureShot(
        6,
        'Cloud DMA required',
        'Not included in $35',
        'The Deadlock listing says Cloud DMA is needed for full functionality. That license is $50 lifetime and is billed on its own.',
        ['Required for full use', 'Lifetime $50', 'Not a second PC in this listing'],
        ['dma', 'required'],
      ),
      featureShot(
        7,
        'Windows security',
        'HVCI through Secure Boot',
        'Windows 10 and 11 are listed with HVCI, Core Isolation, TPM, and Secure Boot left on.',
        ['Windows 10 and 11', 'Security features on', 'See the setup guide'],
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
        title: 'Split prices',
        desc: 'The Deadlock license, the Cloud DMA license, and GREENWARD, Static Server, and AWS are listed as separate costs.',
      },
      {
        title: 'Listed features only',
        desc: 'Aimbot, ESP, last-hit prediction, and auto-dodge stay limited to what the supplier page names.',
      },
      {
        title: 'Single-PC Cloud DMA',
        desc: 'This listing describes Hyper-V on one Windows PC. It does not describe a DMA card plus a second computer.',
      },
      {
        title: 'Checkout on the vendor',
        desc: 'Buttons open the supplier cart. Access length is chosen there, and this site is not the seller.',
      },
    ],
    metrics: [
      { value: '$35', title: '31 days', desc: 'Listed Deadlock license price. Last checked December 2, 2026.' },
      { value: '$150', title: 'Lifetime', desc: 'Listed Deadlock lifetime price. It does not include Cloud DMA.' },
      { value: '$50', title: 'Cloud DMA', desc: 'Separate lifetime license. Extra services are billed on their own.' },
    ],
  },
  setup: {
    eyebrow: 'Setup',
    titleLead: 'Three checks',
    titleHighlight: 'before you buy',
    intro:
      'Confirm Windows, Hyper-V, and the extra Cloud DMA cost, then open the vendor cart that matches the license you actually need.',
    ctaPrimary: 'Compare monthly and lifetime prices',
    ctaSecondary: 'Windows and Hyper-V checklist',
    ctaPrimaryHref: '/deadlock-cheats-price/',
    ctaSecondaryHref: '/system-requirements/',
    steps: [
      {
        step: 'Step 1',
        title: 'Check Windows',
        desc: 'Windows 10 or 11 64-bit, virtualization, Hyper-V, and the listed security features left on.',
      },
      {
        step: 'Step 2',
        title: 'Separate the costs',
        desc: 'The Deadlock license and the $50 Cloud DMA license are different checkouts.',
      },
      {
        step: 'Step 3',
        title: 'Open the vendor cart',
        desc: 'Finish payment on the supplier site and follow that site’s current installer.',
      },
    ],
  },
  compatibility: {
    eyebrow: 'Compatibility',
    title: 'Listed Windows requirements',
    subtitle: 'Requirements named on the Cloud DMA listing. Confirm them on the supplier page before you pay.',
    items: [
      'Windows 10 64-bit',
      'Windows 11 64-bit',
      'CPU virtualization',
      'Hyper-V role',
      '8 GB RAM minimum',
      'HVCI and Core Isolation',
      'TPM and Secure Boot',
      'Stable broadband',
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
        desc: 'Placeholder tier card — describe access periods and included modules.',
        features: [
          'Image slots on the homepage',
          'Guide routes linked from the nav',
          'Checkout via /go/main-product',
          'Scope placeholder',
        ],
        more: 0,
        href: `${catalogBase}elite/`,
        variant: 'popular',
      },
    ],
  },
  products: {
    eyebrow: 'Plans',
    title: 'Deadlock Cheat Plans and Pricing',
    subtitle:
      'The Deadlock license and Cloud DMA are separate checkouts. GREENWARD, Static Server, and AWS are extra purchases whose prices are not listed here.',
    viewAll: 'View utilities',
    get: 'Get',
    explore: 'Explore',
    items: [
      {
        category: 'Core',
        title: PLACEHOLDER_COPY.productName,
        subtitle: '30 days or lifetime',
        desc: 'Placeholder core package description.',
        features: [
          'Plan A price TBD',
          'Plan B price TBD',
          'Module list placeholder',
          'Checkout picker placeholder',
        ],
        more: 0,
        href: PRIMARY_CHECKOUT_PATH,
      },
      {
        category: 'Add-on',
        title: 'Cloud DMA',
        subtitle: 'Single-PC Hyper-V',
        desc: 'Placeholder Cloud DMA description.',
        features: [
          'Add-on price TBD',
          'Setup notes placeholder',
          'Hardware notes placeholder',
          'Direct checkout placeholder',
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
    subtitle: 'A typical path from the feature pages to payment on the supplier site.',
    ctaLabel: 'See listed prices',
    ctaHref: '/deadlock-cheats-price/',
    ctaSecondary: 'Read Cloud DMA requirements',
    ctaSecondaryHref: '/cloud-dma/',
    items: [
      {
        num: '01',
        phase: 'Review',
        title: 'Read the feature set',
        desc: 'Start with hero ESP, lane information, aimbot, and the other items the supplier actually lists.',
      },
      {
        num: '02',
        phase: 'Compare',
        title: 'Open the feature pages',
        desc: 'Use the aimbot page and the ESP page when you want those features explained on their own.',
      },
      {
        num: '03',
        phase: 'Decide',
        title: 'Add the required costs',
        desc: 'Count the Deadlock license, the Cloud DMA license, and any extra services the cart still asks for.',
      },
      {
        num: '04',
        phase: 'Pay',
        title: 'Finish on the vendor site',
        desc: 'Choose 31 days or lifetime there. This site does not pick the access length for you.',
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
        href: '/cloud-dma/',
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
        a: 'Read the homepage feature cards, then the aimbot and ESP pages, before you open checkout.',
      },
      {
        num: '02',
        q: 'How do prices work?',
        a: 'The listed Deadlock license is $35 for 31 days or $150 lifetime. Cloud DMA is a separate $50 lifetime license. Confirm the cart total.',
      },
      {
        num: '03',
        q: 'What PC do I need?',
        a: 'The Cloud DMA listing asks for Windows 10 or 11 64-bit, Hyper-V, virtualization, and at least 8 GB of RAM.',
      },
    ],
  },
  footer: {
    explore: 'Explore',
    tagline: `Independent Deadlock feature, price, and setup guides on ${SITE_DOMAIN}. Checkout stays on the vendor site.`,
    exploreLinks: [
      { href: '/deadlock-aimbot/', label: 'Aimbot', ariaLabel: 'Deadlock aimbot features' },
      { href: '/deadlock-esp/', label: 'ESP', ariaLabel: 'Deadlock ESP features' },
      { href: '/deadlock-cheats-price/', label: 'Pricing', ariaLabel: 'Deadlock cheat pricing' },
      { href: '/cloud-dma/', label: 'Cloud DMA', ariaLabel: 'Cloud DMA requirements' },
      { href: '/system-requirements/', label: 'Setup', ariaLabel: 'Deadlock cheat setup requirements' },
    ],
    support: 'Support',
    legal: 'Legal',
    privacy: 'Privacy',
    terms: 'Terms',
    about: 'About',
  },
  legalPages: {
    about: {
      title: `About ${PLACEHOLDER_COPY.siteName}`,
      description: `Who publishes ${SITE_DOMAIN}, how we test screenshots, and how affiliate checkout works.`,
      sections: [
        {
          heading: 'Publisher',
          paragraphs: [
            `${PLACEHOLDER_COPY.siteName} is an independent affiliate site for the listed Deadlock product. It is not deadlockcheats.org, and it is not the game publisher or the seller.`,
            'We are not endorsed by the game publisher or any anti-cheat vendor. Vendor licenses ship only after you finish payment on the affiliate checkout bridge.',
          ],
        },
        {
          heading: 'What we publish',
          paragraphs: [
            'The six public guides cover the Deadlock feature set, aimbot, ESP, listed prices, Cloud DMA, and Windows setup. They do not add features the supplier page does not name.',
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
            'Screenshot slots stay empty until a verified still exists. Alt text will describe that still, not a feature the image does not show.',
            'Listed figures last checked December 2, 2026 are $35 for 31 days, $150 lifetime, and $50 for Cloud DMA lifetime. The vendor cart is the binding total.',
            'When the game publisher ships a lighting or UI change, we replace stills and adjust copy instead of leaving outdated claims live.',
          ],
        },
        {
          heading: 'How guides stay independent',
          paragraphs: [
            'Navigation order follows shopper intent—ESP, aim, bans, requirements—not partner payouts.',
            'We do not accept payment to reorder feature lists or to add safety claims the supplier does not make.',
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