/**
 * MYR → EUR conversion for enerG+ prices. ECentra sets prices in Malaysian ringgit; we show an
 * indicative euro amount at the European Central Bank reference rate (via Frankfurter, no key),
 * refreshed once a day. The page always names the rate and its date.
 */

export type MyrEurRate = {
  /** Euro per one ringgit. */
  rate: number;
  /** ECB reference date, ISO `YYYY-MM-DD`. */
  date: string;
  /** False when the live rate could not be loaded and the fallback is shown. */
  live: boolean;
};

const RATE_URL = "https://api.frankfurter.dev/v1/latest?base=MYR&symbols=EUR";

/** Last known ECB rate, used only if the rate service is unreachable at build/revalidate time. */
export const FALLBACK_RATE: MyrEurRate = { rate: 0.22214, date: "2026-12-10", live: false };

export function parseRateResponse(body: unknown): MyrEurRate | null {
  if (!body || typeof body !== "object") return null;
  const { date, rates } = body as { date?: unknown; rates?: { EUR?: unknown } };
  const rate = rates?.EUR;
  if (typeof rate !== "number" || !Number.isFinite(rate) || rate <= 0 || rate > 1) return null;
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  return { rate, date, live: true };
}

export async function getMyrEurRate(fetchImpl: typeof fetch = fetch): Promise<MyrEurRate> {
  try {
    const response = await fetchImpl(RATE_URL, {
      next: { revalidate: 86_400 },
      signal: AbortSignal.timeout(4000),
    } as RequestInit);
    if (!response.ok) return FALLBACK_RATE;
    return parseRateResponse(await response.json()) ?? FALLBACK_RATE;
  } catch {
    return FALLBACK_RATE;
  }
}

/** Euro amount rounded to whole cents. */
export function myrToEur(myr: number, rate: MyrEurRate) {
  return Math.round(myr * rate.rate * 100) / 100;
}

const NUMBER_LOCALE: Record<string, string> = { en: "en-IE", de: "de-DE", lv: "lv-LV", tr: "tr-TR" };

export function formatEur(amount: number, locale: string) {
  return new Intl.NumberFormat(NUMBER_LOCALE[locale] ?? "en-IE", {
    style: "currency",
    currency: "EUR",
  }).format(amount);
}

export function formatMyr(amount: number, locale: string) {
  return `RM ${new Intl.NumberFormat(NUMBER_LOCALE[locale] ?? "en-IE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)}`;
}

export function formatRateDate(date: string, locale: string) {
  const [y, m, d] = date.split("-").map(Number);
  return new Intl.DateTimeFormat(NUMBER_LOCALE[locale] ?? "en-IE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}
