"use client";

import { useEffect } from "react";
import type { PostHog } from "posthog-js";
import { CONSENT_KEY, POSTHOG_CONSENT_EVENT } from "@/lib/cookie-consent";

let posthog: PostHog | null = null;
let loading: Promise<void> | null = null;

/** The PostHog script (about 70 KB) only loads once a visitor has consented. */
function startPostHog(): Promise<void> {
  if (posthog) {
    posthog.opt_in_capturing();
    return Promise.resolve();
  }
  if (loading) return loading;

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

  if (!token || !host) return Promise.resolve();

  loading = import("posthog-js").then(({ default: ph }) => {
    ph.init(token, {
      api_host: host,
      defaults: "2026-01-30",
      capture_pageview: "history_change",
    });
    posthog = ph;
  });
  return loading;
}

export function PostHogAnalytics() {
  useEffect(() => {
    try {
      if (window.localStorage.getItem(CONSENT_KEY) === "all") {
        void startPostHog();
      }

      const handleConsent = (event: Event) => {
        if (!(event instanceof CustomEvent)) return;
        if (event.detail === "all") {
          void startPostHog();
        } else if (posthog) {
          // Consent withdrawn: stop capturing and clear PostHog's cookie and storage.
          posthog.opt_out_capturing();
          posthog.reset();
        }
      };

      window.addEventListener(POSTHOG_CONSENT_EVENT, handleConsent);
      return () => window.removeEventListener(POSTHOG_CONSENT_EVENT, handleConsent);
    } catch {
      return undefined;
    }
  }, []);

  return null;
}

/** Records a named event if the visitor consented to analytics; otherwise does nothing. */
export function captureEvent(name: string, properties?: Record<string, unknown>) {
  if (posthog) posthog.capture(name, properties);
}
