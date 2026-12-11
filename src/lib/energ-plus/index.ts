import { rootPageHref, rootSwitcherPathname } from "@/lib/root-site";
import type { EnergProductId } from "./catalog";
import { de } from "./copy/de";
import { en } from "./copy/en";
import { lv } from "./copy/lv";
import { tr } from "./copy/tr";
import type { EnergCopy } from "./copy/types";
import { journalDe } from "./journal/de";
import { journalEn } from "./journal/en";
import { journalLv } from "./journal/lv";
import { journalTr } from "./journal/tr";
import { JOURNAL_META } from "./journal/meta";
import { JOURNAL_SLUGS, type JournalArticle, type JournalSlug } from "./journal/types";

const COPY: Record<string, EnergCopy> = { en, lv, de, tr };
const JOURNAL: Record<string, Record<JournalSlug, JournalArticle>> = {
  en: journalEn,
  lv: journalLv,
  de: journalDe,
  tr: journalTr,
};

export function getEnergCopy(locale: string): EnergCopy {
  return COPY[locale] ?? en;
}

export function getJournal(locale: string) {
  const articles = JOURNAL[locale] ?? journalEn;
  return JOURNAL_SLUGS.map((slug) => ({ ...articles[slug], meta: JOURNAL_META[slug] }));
}

export function getJournalArticle(locale: string, slug: JournalSlug) {
  const articles = JOURNAL[locale] ?? journalEn;
  return { ...articles[slug], meta: JOURNAL_META[slug] };
}

/** Public paths below the locale, used for canonical URLs, sitemap and links. */
export const ENERG_PATHS = {
  hub: "energ-plus",
  product: (id: EnergProductId) => `energ-plus/${id}`,
  technology: "energ-plus/technology",
  howToWear: "energ-plus/how-to-wear",
  sizes: "energ-plus/size-guide",
  faq: "energ-plus/faq",
  order: "energ-plus/order",
  membership: "energ-plus/membership",
  journal: "journal",
  article: (slug: JournalSlug) => `journal/${slug}`,
} as const;

export function energHref(locale: string, path: string) {
  return rootPageHref(locale, path);
}

export function energSwitcher(path: string) {
  return rootSwitcherPathname(path);
}

export { JOURNAL_SLUGS };
export type { JournalSlug };
