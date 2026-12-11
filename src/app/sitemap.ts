import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { CAMPAIGN_SLUGS } from "@/lib/campaign-slugs";
import { getSiteSurface, type SiteSurface } from "@/lib/domains";
import { ENERG_PRODUCT_IDS } from "@/lib/energ-plus/catalog";
import { JOURNAL_SLUGS } from "@/lib/energ-plus/journal/types";
import { JOURNAL_META } from "@/lib/energ-plus/journal/meta";
import { localesForPath } from "@/i18n/routing";
import { HOME_SITE_SLUGS } from "@/lib/home-site-content";
import {
  ROOT_INDEXABLE_ORIGIN,
  getIndexableOrigin,
  languageAlternates,
  localizedUrl,
} from "@/lib/seo";
import { SECTOR_SLUGS } from "@/lib/sector-slugs";

const PRO_PATHS = [
  "",
  "how-it-works",
  "offers",
  "professionals",
  "professionals/sectors",
  "compare",
  "compare/pemf-systems",
  "compare/pemf-vs-red-light",
  "compare/frequency-vs-cold-plunge",
  "contact",
  "booking",
  "pilot",
  "fizioterapija",
  "privacy",
  "terms",
  "cookie-policy",
  "imprint",
  ...CAMPAIGN_SLUGS.filter((slug) => slug !== "fizioterapija"),
  ...SECTOR_SLUGS.map((slug) => `professionals/${slug}`),
];

const HOME_PATHS = [
  "",
  "how-it-works",
  "programs",
  "sanza-experiences",
  "recovery",
  "sleep",
  "stress-reset",
  "faq",
  "privacy",
  "terms",
  "cookie-policy",
  "imprint",
  ...HOME_SITE_SLUGS,
] as const;

/** Umbrella pages on nordoravital.com. Add a path when its route ships (see LIVE_ROOT_SECTIONS). */
const ROOT_PATHS = [
  "",
  "energ-plus",
  ...ENERG_PRODUCT_IDS.map((id) => `energ-plus/${id}`),
  "energ-plus/technology",
  "energ-plus/how-to-wear",
  "energ-plus/size-guide",
  "energ-plus/faq",
  "energ-plus/order",
  "energ-plus/membership",
  "journal",
  ...JOURNAL_SLUGS.map((slug) => `journal/${slug}`),
] as const;

const LOW_PRIORITY = new Set(["privacy", "terms", "cookie-policy", "imprint"]);

/** Last content update of the umbrella pages; journal articles use their own `updated` date. */
const ROOT_CONTENT_UPDATED = "2026-12-11";

function rootLastModified(path: string): string {
  const slug = path.startsWith("journal/") ? path.slice("journal/".length) : null;
  const meta = slug ? JOURNAL_META[slug as keyof typeof JOURNAL_META] : undefined;
  return meta?.updated ?? ROOT_CONTENT_UPDATED;
}

function entriesFor(origin: string, paths: readonly string[], lastModified?: (path: string) => string): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const path of paths) {
    const languages = languageAlternates(origin, path);
    for (const locale of localesForPath(path)) {
      entries.push({
        url: localizedUrl(origin, locale, path),
        ...(lastModified ? { lastModified: lastModified(path) } : {}),
        changeFrequency: path ? "monthly" : "weekly",
        priority: path ? (LOW_PRIORITY.has(path) ? 0.3 : 0.7) : 1,
        alternates: { languages },
      });
    }
  }
  return entries;
}

function originFor(surface: SiteSurface) {
  return getIndexableOrigin(surface);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const heads = await headers();
  const surface = getSiteSurface(
    heads.get("x-forwarded-host") ?? heads.get("host"),
  );

  if (surface === "home") {
    return entriesFor(originFor("home"), HOME_PATHS);
  }

  if (surface === "pro") {
    return entriesFor(originFor("pro"), PRO_PATHS);
  }

  return [
    ...entriesFor(ROOT_INDEXABLE_ORIGIN, ROOT_PATHS, rootLastModified),
    ...entriesFor(originFor("pro"), PRO_PATHS),
    ...entriesFor(originFor("home"), HOME_PATHS),
  ];
}
