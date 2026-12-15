import content from './content.json';

export interface ContentSection {
  heading: string;
  paragraphs: string[];
}

export interface Faq {
  question: string;
  answer: string;
}

export interface ContentItem {
  number: number;
  title: string;
  slug: string;
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  sections: ContentSection[];
  faqTitle: string;
  faqs: Faq[];
}

// Generated from "SEO_Texte_KanzleiPel_final_korrigiert_22-09-2026.docx".
// Sections 1–13 are landing pages, 14–16 are blog posts.
export const pages: ContentItem[] = content.pages;
export const posts: ContentItem[] = content.posts;

export const pagePath = (item: ContentItem) => `/${item.slug}`;
export const postPath = (item: ContentItem) => `/blog/${item.slug}`;

export const getPage = (slug?: string) => pages.find((p) => p.slug === slug);
export const getPost = (slug?: string) => posts.find((p) => p.slug === slug);

const cities = ['Oberhausen', 'Bottrop', 'Essen', 'Duisburg'];
const topics = ['Steuerrecht', 'Betriebsprüfung', 'Haftungsbescheid'];

const cityOf = (item: ContentItem) => cities.find((c) => item.title.endsWith(c));
const topicOf = (item: ContentItem) => topics.find((t) => item.title.startsWith(t));

/** Footer / overview groups: one column per topic, plus international. */
export const pageGroups = topics.map((topic) => ({
  title: topic,
  items: pages.filter((p) => topicOf(p) === topic),
}));

export const internationalPages = pages.filter((p) => !cityOf(p));

/** Same city or same topic first, so every page links to its closest siblings. */
export function relatedPages(item: ContentItem, limit = 6): ContentItem[] {
  const city = cityOf(item);
  const topic = topicOf(item);
  const others = pages.filter((p) => p.slug !== item.slug);
  const close = others.filter((p) => (city && cityOf(p) === city) || (topic && topicOf(p) === topic));
  const rest = others.filter((p) => !close.includes(p));
  return [...close, ...rest].slice(0, limit);
}
