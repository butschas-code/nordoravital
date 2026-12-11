import { defineRouting } from "next-intl/routing";
import {
  LOCALE_COOKIE_MAX_AGE_SECONDS,
  LOCALE_COOKIE_NAME,
} from "@/lib/locale-cookie-constants";

export const routing = defineRouting({
  locales: ["de", "en", "lv", "ru", "tr"],
  defaultLocale: "en",
  localePrefix: "always",
  /** Persists manual language choice; aligns with middleware geo redirect cookie. */
  localeCookie: {
    name: LOCALE_COOKIE_NAME,
    maxAge: LOCALE_COOKIE_MAX_AGE_SECONDS,
    sameSite: "lax",
  },
  localeDetection: true,
});

export type Locale = (typeof routing.locales)[number];

/** Shown in header/footer language switcher. TR remains deck-only (see deck footer links + middleware). */
export const SITE_LOCALES: readonly Locale[] = ["de", "en", "lv", "ru"];

/**
 * enerG+ and the journal on nordoravital.com run in their own languages: no Russian, but Turkish.
 * Everything else keeps SITE_LOCALES.
 */
export const ENERG_LOCALES: readonly Locale[] = ["de", "en", "lv", "tr"];

/** Public or internal path (without locale) that belongs to enerG+ or the journal. */
const ENERG_PATH = /^\/?(gateway\/)?(energ-plus|journal)(\/|$)/;

export function isEnergPath(pathWithoutLocale: string): boolean {
  return ENERG_PATH.test(pathWithoutLocale);
}

/** Languages a page exists in, from its path without the locale prefix. */
export function localesForPath(pathWithoutLocale: string): readonly Locale[] {
  return isEnergPath(pathWithoutLocale) ? ENERG_LOCALES : SITE_LOCALES;
}

/** Turkish is deck-only, except for the enerG+ section (see ENERG_LOCALES). */
export function isDeckOnlyLocale(locale: string): boolean {
  return locale === "tr";
}
