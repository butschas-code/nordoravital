"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { CONSENT_KEY, POSTHOG_CONSENT_EVENT } from "@/lib/cookie-consent";
import { META_PIXEL_ID, energProductFromPath, loadPixel, revokePixel, trackPixel } from "@/lib/meta-pixel";

function trackPage(pathname: string) {
  trackPixel("PageView");
  const product = energProductFromPath(pathname);
  if (product) trackPixel("ViewContent", { content_ids: [product], content_type: "product", content_category: "enerG+" });
}

/**
 * Meta Pixel for the enerG+ pages. Nothing loads before the visitor accepts all
 * cookies; withdrawing consent in the banner revokes it and clears Meta's cookies.
 * Sends PageView on every page and ViewContent on product pages; the order form
 * sends Lead itself.
 */
export function MetaPixel() {
  const pathname = usePathname();
  const pathRef = useRef(pathname);
  const allowedRef = useRef(false);

  // Declared first so a returning visitor's consent is known before the page view below.
  useEffect(() => {
    if (!META_PIXEL_ID) return;
    const pixelId = META_PIXEL_ID;
    try {
      if (window.localStorage.getItem(CONSENT_KEY) === "all") {
        allowedRef.current = true;
        loadPixel(pixelId);
      }
    } catch {
      /* storage blocked: treat as no consent */
    }
    const onConsent = (event: Event) => {
      if (!(event instanceof CustomEvent)) return;
      if (event.detail === "all") {
        const first = !window.fbq;
        allowedRef.current = true;
        loadPixel(pixelId);
        window.fbq?.("consent", "grant");
        if (first) trackPage(pathRef.current);
      } else {
        allowedRef.current = false;
        revokePixel();
      }
    };
    window.addEventListener(POSTHOG_CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(POSTHOG_CONSENT_EVENT, onConsent);
  }, []);

  useEffect(() => {
    pathRef.current = pathname;
    if (allowedRef.current) trackPage(pathname);
  }, [pathname]);

  return null;
}
