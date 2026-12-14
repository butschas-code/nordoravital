/**
 * Meta Pixel helpers for the enerG+ pages. The pixel script is only loaded by
 * `MetaPixel` after the visitor chose "Accept all" in the cookie banner; until
 * then `trackPixel` does nothing.
 */
type Fbq = ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || undefined;

/** Product slugs under /energ-plus/ that count as a product view. */
export const ENERG_PRODUCT_SLUGS = ["power-socks-plus", "power-pants", "power-shirt"] as const;

/** Returns the product slug when `pathname` is an enerG+ product page, e.g. /de/energ-plus/power-pants. */
export function energProductFromPath(pathname: string): string | undefined {
  const match = pathname.match(/\/energ-plus\/([^/?#]+)\/?$/);
  return match && (ENERG_PRODUCT_SLUGS as readonly string[]).includes(match[1]) ? match[1] : undefined;
}

let revoked = false;

export function trackPixel(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined" || typeof window.fbq !== "function" || revoked) return;
  window.fbq("track", event, params);
}

/** Installs Meta's standard fbq stub and loads fbevents.js once. */
export function loadPixel(pixelId: string) {
  revoked = false;
  if (window.fbq) return;
  const fbq: Fbq = function (...args: unknown[]) {
    if (typeof fbq.callMethod === "function") (fbq.callMethod as (...a: unknown[]) => void)(...args);
    else fbq.queue!.push(args);
  };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = fbq;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
  fbq("init", pixelId);
}

/** After consent is withdrawn: stop sending and drop Meta's first-party cookies. */
export function revokePixel() {
  revoked = true;
  window.fbq?.("consent", "revoke");
  for (const name of ["_fbp", "_fbc"]) {
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${location.hostname.replace(/^www\./, "")}`;
  }
}
