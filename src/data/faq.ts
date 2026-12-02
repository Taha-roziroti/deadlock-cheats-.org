import type { IconName } from '../components/icons/types';
import { PRIMARY_CHECKOUT_PATH } from '../config/checkout';
import { SITE_DOMAIN } from '../config/site';
import { PLACEHOLDER_COPY } from './placeholders';
import { normalizeInternalPath } from '../utils/path';

export type FaqTopic =
  | 'all'
  | 'plans'
  | 'esp'
  | 'scripts'
  | 'safety'
  | 'products'
  | 'blog'
  | 'setup';

export interface SiteFaqItem {
  id: string;
  topic: FaqTopic;
  icon: IconName;
  q: string;
  a: string;
  aHtml?: string;
  scopes?: string[];
}

function a(text: string): string {
  return text;
}

function link(text: string, href: string): string {
  return `<a href="${normalizeInternalPath(href)}">${text}</a>`;
}

export const siteFaqs: SiteFaqItem[] = [
  {
    id: 'updates',
    topic: 'products',
    icon: 'faqStatus',
    q: 'Where are FragPunk cheat updates published?',
    a: a(
      'Update notes come from the vendor changelog, not from this domain. After a FragPunk patch, treat feature descriptions here as stale until the vendor listing matches them. This site does not promise same-day updates.',
    ),
  },
  {
    id: 'compatibility',
    topic: 'setup',
    icon: 'faqDiscordHelp',
    q: 'Which Windows versions are listed for FragPunk cheat compatibility?',
    a: a(
      `Windows 10 and Windows 11 are the listed clients. Details, including virtualization for Cloud DMA, are on the ${link('requirements page', '/system-requirements/')}.`,
    ),
  },
  {
    id: 'pricing-listed',
    topic: 'plans',
    icon: 'faqComparePlans',
    q: 'How much do FragPunk cheats cost?',
    a: a(
      `The main package was listed at $35 for 30 days and $150 for lifetime on December 2, 2026. Cloud DMA was listed at $50 and is not included. See ${link('current access options and pricing', '/fragpunk-cheats-pricing/')}.`,
    ),
  },
  {
    id: 'cloud-dma-separate',
    topic: 'products',
    icon: 'faqProductsPage',
    q: 'Is Cloud DMA included with the main purchase?',
    a: a(
      `No. Cloud DMA is a separate license. GREENWARD, Static Server, and AWS are separate again. Read the ${link('FragPunk Cloud DMA licensing page', '/cloud-dma/')} before you add those costs.`,
    ),
  },
  {
    id: 'checkout-flow',
    topic: 'plans',
    icon: 'faqAfterBuy',
    q: 'How does purchase checkout work?',
    a: a(
      `A general buy button opens a ${link('choice between the main package and Cloud DMA', PRIMARY_CHECKOUT_PATH)}. The Cloud DMA page skips that choice and opens the Cloud DMA offer.`,
    ),
  },
  {
    id: 'features-together',
    topic: 'products',
    icon: 'faqProductsPage',
    q: 'Where are aimbot, ESP, and radar explained?',
    a: a(
      `They are one product, so they share the ${link('features page', '/features/')}. This site does not publish separate aimbot or ESP URLs.`,
    ),
  },
  {
    id: 'hwid',
    topic: 'safety',
    icon: 'faqBanRisk',
    q: 'Do you sell a FragPunk HWID spoofer?',
    a: a(
      'No. The hardware-ID utility reviewed for this site does not name FragPunk, so it is not offered as a FragPunk product.',
    ),
  },
  {
    id: 'support',
    topic: 'setup',
    icon: 'faqStatus',
    q: 'Where do I get FragPunk cheat support?',
    a: a(
      `License delivery and reset questions belong to the vendor that takes payment. This site can only correct its own pages. Email ${SITE_DOMAIN} for a broken link or a wrong price, and use the receipt address for order issues.`,
    ),
  },
  {
    id: 'risk-disclaimer',
    topic: 'safety',
    icon: 'faqBanRisk',
    q: 'Can you guarantee I will not be banned?',
    a: a(
      'No. Cheat software can violate the game terms. FragPunk has publicly reported permanent bans related to cheat use. This site does not promise undetected play, zero bans, or ongoing compatibility.',
    ),
  },
  {
    id: 'affiliate',
    topic: 'plans',
    icon: 'faqAfterBuy',
    q: 'Are the checkout links affiliate links?',
    a: a(
      `${PLACEHOLDER_COPY.siteName} may earn a commission if you buy through the vendor bridge. The listed USD prices are the vendor figures we copied on December 2, 2026. The cart total is the one that matters.`,
    ),
  },
];

export const SITE_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'FragPunk cheat questions answered',
  subtitle: 'Updates, Windows clients, Cloud DMA, checkout, and where to get vendor support.',
} as const;

export const CONTEXTUAL_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'Questions on this page',
  subtitle: 'Filtered to topics that match the guide you are reading.',
} as const;

export const SITE_FAQ_FILTER_TOPICS = ['all', 'plans', 'setup', 'products', 'safety'] as const;

export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ['all'];
  for (const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== 'all' && present.has(topic)) topics.push(topic);
  }
  return topics;
}

/** Shared site FAQ items omit copy duplicated on the dedicated /faq/ page. */
const PRODUCT_EMBED_FAQ_SKIP = new Set(['risk-disclaimer', 'windows-reqs', 'feature-pages']);

export function getProductFaqs(slug: string, kind: 'tier' | 'utility'): SiteFaqItem[] {
  const scoped = siteFaqs.filter((f) => f.scopes?.includes(slug));
  const general = siteFaqs.filter((f) => !f.scopes && !PRODUCT_EMBED_FAQ_SKIP.has(f.id));
  const combined = kind === 'tier' ? [...scoped, ...general] : [...scoped, ...general.slice(0, 4)];
  const seen = new Set<string>();
  return combined.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

const blogTopicFaqs: Record<string, SiteFaqItem[]> = {};

export function faqItemsForBlogTag(tag: string): SiteFaqItem[] {
  return blogTopicFaqs[tag] ?? [];
}

export function getAllFaqs(): SiteFaqItem[] {
  return siteFaqs;
}

export function getLandingFaqs(): SiteFaqItem[] {
  return siteFaqs.slice(0, 4);
}

/** Only FAQs scoped to this exact route. A shared slice repeated the same Q&A on every page. */
export function getContentPageFaqs(route: string): SiteFaqItem[] {
  return siteFaqs.filter((item) => item.scopes?.includes(route));
}

export function getBlogFaqs(_tag: string, _slug: string): SiteFaqItem[] {
  return [];
}