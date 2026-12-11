import { localesForPath, routing, SITE_LOCALES, type Locale } from "@/i18n/routing";
import { HOME_DOMAIN, LINKS_STAY_ON_HOST, PRO_DOMAIN } from "@/lib/domains";

/**
 * nordoravital.com is the Nordora Vital umbrella site. Its pages live under the internal
 * `/[locale]/gateway` namespace so they never collide with the professional site's
 * `/[locale]/[campaign]` routes, which share the same app on local and preview hosts.
 *
 * Public URLs on the root domain are clean: `/{locale}` is the homepage, and future
 * sections live at `/{locale}/{section}` (rewritten to `/{locale}/gateway/{section}`).
 */
export const ROOT_INTERNAL_SEGMENT = "gateway";

/** Homepage anchors that the umbrella navigation and fallbacks point at. */
export const ROOT_ANCHORS = {
  pathways: "pathways",
  energPlus: "energ-plus",
  about: "about",
  guides: "guides",
  contact: "contact",
} as const;

/**
 * Sections planned for nordoravital.com (see the root site map in the task brief).
 * Until a section has its own route, its URLs land on the matching homepage section with a
 * temporary redirect instead of being sent to the professional site.
 */
export const ROOT_SECTIONS = {
  "energ-plus": ROOT_ANCHORS.energPlus,
  guides: ROOT_ANCHORS.guides,
  journal: ROOT_ANCHORS.guides,
  ecentra: ROOT_ANCHORS.about,
  about: ROOT_ANCHORS.about,
  contact: ROOT_ANCHORS.contact,
} as const;

export type RootSection = keyof typeof ROOT_SECTIONS;

/**
 * Sections that have real pages under `src/app/[locale]/gateway/<section>`.
 * Add a section here in the same change that ships its route.
 */
export const LIVE_ROOT_SECTIONS: readonly RootSection[] = ["energ-plus", "journal"];

export type RootRouteDecision =
  /** Serve `internalPath`; the address bar keeps the public URL. */
  | { kind: "rewrite"; locale: Locale; internalPath: string }
  | { kind: "redirect"; location: string; status: 301 | 307 }
  /** Not an umbrella-site URL: keep the existing cross-domain handling. */
  | null;

function isLocale(value: string): value is Locale {
  return (routing.locales as readonly string[]).includes(value);
}

function isRootSection(value: string): value is RootSection {
  return Object.prototype.hasOwnProperty.call(ROOT_SECTIONS, value);
}

/**
 * Decide how nordoravital.com handles a path other than `/`. Pure, so it is unit-tested.
 * `fallbackLocale` is the visitor's negotiated locale (cookie / Accept-Language / geo).
 */
export function resolveRootPath(pathname: string, fallbackLocale: Locale): RootRouteDecision {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return null;

  const hasLocale = isLocale(segments[0]);
  const rest = hasLocale ? segments.slice(1) : segments;
  const requestedLocale = hasLocale ? segments[0] : null;
  // enerG+ and the journal run in ENERG_LOCALES (with Turkish, without Russian); the rest of the
  // umbrella site in SITE_LOCALES. A language a page doesn't exist in falls back to English.
  const pageLocales = localesForPath(rest.join("/"));
  const inPageLocales = (l: string): l is Locale => (pageLocales as readonly string[]).includes(l);
  const locale: Locale =
    requestedLocale && inPageLocales(requestedLocale)
      ? requestedLocale
      : requestedLocale
        ? "en"
        : inPageLocales(fallbackLocale)
          ? fallbackLocale
          : "en";

  if (hasLocale && rest.length === 0) {
    return requestedLocale === locale
      ? { kind: "rewrite", locale, internalPath: `/${locale}/${ROOT_INTERNAL_SEGMENT}` }
      : { kind: "redirect", location: `/${locale}`, status: 301 };
  }

  // The internal namespace is never a public URL.
  if (hasLocale && rest[0] === ROOT_INTERNAL_SEGMENT) {
    const publicRest = rest.slice(1).join("/");
    return {
      kind: "redirect",
      location: publicRest ? `/${locale}/${publicRest}` : `/${locale}`,
      status: 301,
    };
  }

  const section = rest[0];
  if (!section || !isRootSection(section)) return null;

  if (!LIVE_ROOT_SECTIONS.includes(section)) {
    return { kind: "redirect", location: `/${locale}#${ROOT_SECTIONS[section]}`, status: 307 };
  }

  if (requestedLocale !== locale) {
    return { kind: "redirect", location: `/${locale}/${rest.join("/")}`, status: 301 };
  }

  return {
    kind: "rewrite",
    locale,
    internalPath: `/${locale}/${ROOT_INTERNAL_SEGMENT}/${rest.join("/")}`,
  };
}

/* ── Links ───────────────────────────────────────────────────────────────────
 * Local development and Vercel previews serve every surface on one host
 * (umbrella at /{locale}/gateway, pro at /{locale}, homeuse at /{locale}/home).
 * Production links to the real domains. See LINKS_STAY_ON_HOST.
 */

/** The umbrella homepage, optionally at one of its sections. */
export function rootHomeHref(locale: string, anchor?: string) {
  const base = LINKS_STAY_ON_HOST ? `/${locale}/${ROOT_INTERNAL_SEGMENT}` : `/${locale}`;
  return anchor ? `${base}#${anchor}` : base;
}

/** A page of the umbrella site below the homepage, e.g. `energ-plus/power-socks-plus`. */
export function rootPageHref(locale: string, path: string) {
  // Link straight to English when the page doesn't exist in this language (e.g. enerG+ in Russian).
  const target = (localesForPath(path) as readonly string[]).includes(locale) ? locale : "en";
  const base = LINKS_STAY_ON_HOST ? `/${target}/${ROOT_INTERNAL_SEGMENT}` : `/${target}`;
  return path ? `${base}/${path}` : base;
}

/** The pathname the language switcher should localize for an umbrella page below the homepage. */
export function rootSwitcherPathname(path: string) {
  return LINKS_STAY_ON_HOST ? `/${ROOT_INTERNAL_SEGMENT}/${path}` : `/${path}`;
}

/** The pathname the language switcher should localize on the umbrella homepage. */
export const ROOT_HOME_SWITCHER_PATHNAME = LINKS_STAY_ON_HOST ? `/${ROOT_INTERNAL_SEGMENT}` : "/";

/** A page on the professional site (pro.nordoravital.com). */
export function proSiteHref(locale: string, path = "") {
  return LINKS_STAY_ON_HOST ? `/${locale}${path}` : `https://${PRO_DOMAIN}/${locale}${path}`;
}

/** A page on the home-use site (homeuse.nordoravital.com). */
export function homeSiteHref(locale: string, path = "") {
  return LINKS_STAY_ON_HOST ? `/${locale}/home${path}` : `https://${HOME_DOMAIN}/${locale}${path}`;
}

export const CONTACT_EMAIL = "info@nordoravital.com";
export const CONTACT_PHONE_DISPLAY = "+371 20 727 915";
export const CONTACT_PHONE_TEL = "+37120727915";
