import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing, isDeckOnlyLocale, isEnergPath, type Locale } from "./i18n/routing";
import {
  LOCALE_COOKIE_MAX_AGE_SECONDS,
  LOCALE_COOKIE_NAME,
} from "./lib/locale-cookie-constants";
import { resolveDefaultLocale } from "./lib/locale-from-request";
import { resolveCampaignSlugForLocale } from "./lib/campaign-slugs";
import {
  getDomainForSurface,
  getSiteSurface,
  type SiteSurface,
} from "./lib/domains";
import { ROOT_INTERNAL_SEGMENT, resolveRootPath } from "./lib/root-site";
import { ROOT_INDEXABLE_ORIGIN } from "./lib/seo";

const intlMiddleware = createMiddleware(routing);

const LOCALE_PATH_PREFIX = routing.locales.join("|");

function pathnameHasLocale(pathname: string): boolean {
  return new RegExp(`^\\/(${LOCALE_PATH_PREFIX})(\\/|$)`).test(pathname);
}

function pathnameWithoutLocalePrefix(pathname: string): { locale: string; rest: string } | null {
  const m = pathname.match(/^\/([^/]+)(\/.*)?$/);
  if (!m) return null;
  return { locale: m[1], rest: m[2] ?? "" };
}

/** RU/TR URLs are only valid for `/deck`; otherwise send users to the same path under English. */
function redirectDeckOnlyLocaleFromNonDeck(pathname: string): string | null {
  const parsed = pathnameWithoutLocalePrefix(pathname);
  if (!parsed || !isDeckOnlyLocale(parsed.locale)) return null;
  if (parsed.rest === "" || parsed.rest === "/") {
    return "/en";
  }
  const segments = parsed.rest.split("/").filter(Boolean);
  if (segments[0] === "deck" || segments[0] === "flyers") {
    return null;
  }
  // enerG+ and the journal are published in Turkish.
  if (isEnergPath(parsed.rest)) {
    return null;
  }
  return `/en/${segments.join("/")}`;
}

const PUBLIC_FILE =
  /\.(ico|png|jpg|jpeg|svg|webp|gif|txt|xml|webmanifest|woff2?)$/i;

function isPublicAsset(pathname: string): boolean {
  return PUBLIC_FILE.test(pathname);
}

function withPathnameHeader(request: NextRequest): NextResponse {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nordora-pathname", request.nextUrl.pathname);
  requestHeaders.set(
    "x-nordora-surface",
    getSiteSurface(request.headers.get("x-forwarded-host") ?? request.headers.get("host")),
  );
  return NextResponse.next({ request: { headers: requestHeaders } });
}

function withNordoraHeaders(
  request: NextRequest,
  pathname: string,
  surface: SiteSurface,
) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nordora-pathname", pathname);
  requestHeaders.set("x-nordora-surface", surface);
  return requestHeaders;
}

function setLocaleCookie(response: NextResponse, locale: string) {
  response.cookies.set(LOCALE_COOKIE_NAME, locale, {
    path: "/",
    maxAge: LOCALE_COOKIE_MAX_AGE_SECONDS,
    sameSite: "lax",
  });
  return response;
}

function rewriteToLocalePath(
  request: NextRequest,
  pathname: string,
  surface: SiteSurface,
  locale = resolveDefaultLocale(request),
  displayPathname = pathname,
) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  const requestHeaders = withNordoraHeaders(request, displayPathname, surface);
  requestHeaders.set("X-NEXT-INTL-LOCALE", locale);
  const response = NextResponse.rewrite(url, {
    request: { headers: requestHeaders },
  });
  return setLocaleCookie(response, locale);
}

function redirectToSurface(
  request: NextRequest,
  surface: "pro" | "home",
  pathname = request.nextUrl.pathname,
  status = 301,
) {
  const url = request.nextUrl.clone();
  url.protocol = "https:";
  url.hostname = getDomainForSurface(surface);
  url.port = "";
  url.pathname = pathname;
  return NextResponse.redirect(url, status);
}

function homeInternalPath(pathname: string, locale: string) {
  const cleanPathname = pathnameHasLocale(pathname)
    ? pathnameWithoutLocalePrefix(pathname)?.rest || "/"
    : pathname;
  if (cleanPathname === "/flyers" || cleanPathname.startsWith("/flyers/")) {
    return `/${locale}${cleanPathname}`;
  }
  if (cleanPathname === "/" || cleanPathname === "") {
    return `/${locale}/home`;
  }
  if (cleanPathname === "/home" || cleanPathname.startsWith("/home/")) {
    return `/${locale}${cleanPathname}`;
  }
  return `/${locale}/home${cleanPathname}`;
}

function isRootGatewayInternalPath(pathname: string): boolean {
  const parsed = pathnameWithoutLocalePrefix(pathname);
  return Boolean(
    parsed &&
      routing.locales.includes(parsed.locale as Locale) &&
      (parsed.rest === `/${ROOT_INTERNAL_SEGMENT}` ||
        parsed.rest.startsWith(`/${ROOT_INTERNAL_SEGMENT}/`)),
  );
}

function isHomeInternalPath(pathname: string): boolean {
  const parsed = pathnameWithoutLocalePrefix(pathname);
  return Boolean(
    parsed &&
      routing.locales.includes(parsed.locale as Locale) &&
      (parsed.rest === "/home" || parsed.rest.startsWith("/home/")),
  );
}

function isProHomePath(pathname: string): pathname is `/${Locale}/home` {
  const parsed = pathnameWithoutLocalePrefix(pathname);
  return Boolean(
    parsed &&
      routing.locales.includes(parsed.locale as Locale) &&
      parsed.rest === "/home",
  );
}

function localeFromPrefixedPath(pathname: string, request: NextRequest): Locale {
  const parsed = pathnameWithoutLocalePrefix(pathname);
  if (parsed && routing.locales.includes(parsed.locale as Locale)) {
    return parsed.locale as Locale;
  }
  return resolveDefaultLocale(request);
}

/** Share aliases such as /en/physiotherapy consolidate onto the Latvian slug. */
function redirectCampaignAlias(pathname: string): string | null {
  const parsed = pathnameWithoutLocalePrefix(pathname);
  if (!parsed || !routing.locales.includes(parsed.locale as Locale)) return null;
  const segments = parsed.rest.split("/").filter(Boolean);
  if (segments.length !== 1) return null;
  const resolved = resolveCampaignSlugForLocale(segments[0], parsed.locale);
  if (!resolved || resolved === segments[0]) return null;
  return `/${parsed.locale}/${resolved}`;
}

function redirectLegacyHomeExperiencePath(request: NextRequest, surface: SiteSurface) {
  const parsed = pathnameWithoutLocalePrefix(request.nextUrl.pathname);
  if (!parsed || !routing.locales.includes(parsed.locale as Locale)) return null;

  const nextPath =
    parsed.rest === "/the-sanza-experience"
      ? `/${parsed.locale}/how-it-works`
      : parsed.rest === "/home/the-sanza-experience"
        ? `/${parsed.locale}/home/how-it-works`
        : null;
  if (!nextPath) return null;

  const url = request.nextUrl.clone();
  url.pathname = nextPath;
  const response = NextResponse.redirect(url, 301);
  response.headers.set("x-nordora-surface", surface);
  return setLocaleCookie(response, parsed.locale);
}

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const surface = getSiteSurface(
    request.headers.get("x-forwarded-host") ?? request.headers.get("host"),
  );

  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/_vercel")
  ) {
    return withPathnameHeader(request);
  }

  if (process.env.NODE_ENV === "production" && /\/flyers(?:\/|$)/.test(pathname)) {
    return new NextResponse(null, { status: 404 });
  }

  if (isPublicAsset(pathname)) {
    return withPathnameHeader(request);
  }

  /** Private CF Liepāja proposal. Unprefixed URL is Latvian. English stays at /en/cf-liepaja. */
  if (pathname === "/cf-liepaja" || pathname === "/cf-liepaja/") {
    return rewriteToLocalePath(request, "/lv/cf-liepaja", surface, "lv", "/cf-liepaja");
  }
  if (/^\/(de|ru|tr)\/cf-liepaja\/?$/.test(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/cf-liepaja";
    return NextResponse.redirect(url, 308);
  }

  if (surface === "legacyHome") {
    return redirectToSurface(request, "home");
  }

  const legacyHomeExperienceRedirect = redirectLegacyHomeExperiencePath(request, surface);
  if (legacyHomeExperienceRedirect) {
    return legacyHomeExperienceRedirect;
  }

  const pilotMatch = pathname.match(/^(\/(?:de|en|lv|ru|tr))?\/pilot-program\/?$/);
  if (pilotMatch) {
    const locale = pilotMatch[1] ? (pilotMatch[1].slice(1) as Locale) : resolveDefaultLocale(request);
    if (surface === "root") {
      return redirectToSurface(request, "pro", `/${locale}/pilot`, 301);
    }
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}/pilot`;
    return setLocaleCookie(NextResponse.redirect(url, 301), locale);
  }

  if (surface === "root") {
    if (pathname === "/" || pathname === "") {
      const locale = resolveDefaultLocale(request);
      return rewriteToLocalePath(request, `/${locale}/${ROOT_INTERNAL_SEGMENT}`, "root", locale, "/");
    }

    /** Umbrella-site URLs (/{locale}, /{locale}/energ-plus, …) stay on nordoravital.com. */
    const rootDecision = resolveRootPath(pathname, resolveDefaultLocale(request));
    if (rootDecision?.kind === "rewrite") {
      return rewriteToLocalePath(
        request,
        rootDecision.internalPath,
        "root",
        rootDecision.locale,
        pathname,
      );
    }
    if (rootDecision?.kind === "redirect") {
      const url = request.nextUrl.clone();
      const [nextPath, hash] = rootDecision.location.split("#");
      url.pathname = nextPath;
      url.hash = hash ? `#${hash}` : "";
      return NextResponse.redirect(url, rootDecision.status);
    }

    const locale = pathnameHasLocale(pathname)
      ? localeFromPrefixedPath(pathname, request)
      : resolveDefaultLocale(request);

    if (isHomeInternalPath(pathname)) {
      const parsed = pathnameWithoutLocalePrefix(pathname);
      const rest = parsed?.rest ?? "";
      const publicRest = rest === "/home" ? "" : rest.replace(/^\/home/, "");
      return redirectToSurface(request, "home", `/${locale}${publicRest}`, 301);
    }

    const cleanPath = pathnameHasLocale(pathname)
      ? pathname
      : pathname === "/"
        ? `/${locale}`
        : `/${locale}${pathname}`;

    return redirectToSurface(request, "pro", cleanPath, 301);
  }

  if (surface === "local" && (pathname === "/" || pathname === "")) {
    const locale = resolveDefaultLocale(request);
    return rewriteToLocalePath(request, `/${locale}/${ROOT_INTERNAL_SEGMENT}`, "root", locale, "/");
  }

  /** The umbrella namespace belongs to nordoravital.com, never to the pro or homeuse hosts. */
  if ((surface === "pro" || surface === "home") && isRootGatewayInternalPath(pathname)) {
    const parsed = pathnameWithoutLocalePrefix(pathname);
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.hostname = new URL(ROOT_INDEXABLE_ORIGIN).hostname;
    url.port = "";
    url.pathname = `/${parsed?.locale ?? "en"}`;
    return NextResponse.redirect(url, 301);
  }

  if (surface === "home") {
    const locale = pathnameHasLocale(pathname)
      ? localeFromPrefixedPath(pathname, request)
      : resolveDefaultLocale(request);

    if (isHomeInternalPath(pathname)) {
      const parsed = pathnameWithoutLocalePrefix(pathname);
      const rest = parsed?.rest ?? "";
      const publicRest = rest === "/home" ? "" : rest.replace(/^\/home/, "");
      const url = request.nextUrl.clone();
      url.pathname = `/${locale}${publicRest}`;
      return setLocaleCookie(NextResponse.redirect(url, 301), locale);
    }

    if (!pathnameHasLocale(pathname)) {
      const stripped =
        pathname === "/home" || pathname.startsWith("/home/")
          ? pathname.replace(/^\/home/, "") || "/"
          : pathname;
      const url = request.nextUrl.clone();
      url.pathname = stripped === "/" ? `/${locale}` : `/${locale}${stripped}`;
      return setLocaleCookie(NextResponse.redirect(url, 301), locale);
    }

    return rewriteToLocalePath(
      request,
      homeInternalPath(pathname, locale),
      "home",
      locale,
      pathname,
    );
  }

  if (surface === "pro") {
    if (isProHomePath(pathname)) {
      const locale = localeFromPrefixedPath(pathname, request);
      const url = request.nextUrl.clone();
      url.pathname = `/${locale}`;
      return setLocaleCookie(NextResponse.redirect(url, 301), locale);
    }

    if (pathname === "/home" || pathname.startsWith("/home/")) {
      return redirectToSurface(
        request,
        "home",
        pathname.replace(/^\/home/, "") || "/",
        301,
      );
    }

    if (!pathnameHasLocale(pathname)) {
      const locale = resolveDefaultLocale(request);
      const url = request.nextUrl.clone();
      url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
      return setLocaleCookie(NextResponse.redirect(url, 301), locale);
    }
  }

  /** Legacy /deck → canonical localized URL */
  if (pathname === "/deck" || pathname === "/deck/") {
    const locale = resolveDefaultLocale(request);
    return rewriteToLocalePath(request, `/${locale}/deck`, surface, locale, `/${locale}/deck`);
  }

  if (!pathnameHasLocale(pathname)) {
    const locale = resolveDefaultLocale(request);
    const url = request.nextUrl.clone();
    const suffix = pathname === "/" ? "" : pathname;
    url.pathname = `/${locale}${suffix}`;
    return setLocaleCookie(NextResponse.redirect(url, 301), locale);
  }

  const deckOnlyRedirect = redirectDeckOnlyLocaleFromNonDeck(pathname);
  if (deckOnlyRedirect) {
    const url = request.nextUrl.clone();
    url.pathname = deckOnlyRedirect;
    return NextResponse.redirect(url, 301);
  }

  const aliasTarget = redirectCampaignAlias(pathname);
  if (aliasTarget) {
    const url = request.nextUrl.clone();
    url.pathname = aliasTarget;
    const locale = pathnameWithoutLocalePrefix(pathname)?.locale ?? "en";
    return setLocaleCookie(NextResponse.redirect(url, 301), locale);
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nordora-pathname", pathname);
  requestHeaders.set("x-nordora-surface", surface);
  return intlMiddleware(new NextRequest(request.url, { headers: requestHeaders }));
}

export const config = {
  matcher: [
    "/",
    "/(de|en|lv|ru|tr)/:path*",
    "/((?!_next|_vercel|api|.*\\..*).*)",
  ],
};
