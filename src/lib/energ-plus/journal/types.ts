import type { EnergProductId } from "@/lib/energ-plus/catalog";

export const JOURNAL_SLUGS = [
  "what-is-graphene-clothing",
  "far-infrared-clothing-what-science-says",
  "terahertz-patch-in-clothing",
  "calf-muscle-pump-everyday-movement",
  "warm-feet-baltic-winter",
  "long-flights-and-long-days",
  "wellness-wear-vs-compression-wear",
  "graphene-socks",
] as const;

export type JournalSlug = (typeof JOURNAL_SLUGS)[number];

export type JournalSection = {
  heading: string;
  /** 40–60 word direct answer shown first (answer-engine friendly). */
  answer?: string;
  paragraphs: string[];
  bullets?: string[];
};

export type JournalArticle = {
  slug: JournalSlug;
  title: string;
  description: string;
  /** Short label for cards. */
  kicker: string;
  takeaways: string[];
  sections: JournalSection[];
  faq: { q: string; a: string }[];
  imageAlt: string;
};

/** Language-neutral article data. */
export type JournalArticleMeta = {
  slug: JournalSlug;
  published: string;
  updated: string;
  minutes: number;
  image: string;
  products: EnergProductId[];
  sources: { label: string; url: string }[];
};
