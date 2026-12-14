/**
 * Records enerG+ order and membership requests as leads under Nordora Vital in Orbit CRM
 * (POST /api/integrations/nordora-vital/energ). Best effort: the visitor's request never
 * fails because the CRM is down; the team email still carries everything.
 */
export type OrbitEnergLead = {
  kind: "energ-order" | "energ-member";
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  country?: string;
  city?: string;
  address?: string;
  locale?: string;
  summary: string;
  estimatedValueEur?: number;
  details?: Record<string, string | number | boolean | null>;
};

export type OrbitResult =
  | { ok: true }
  | { ok: false; reason: "not_configured" | "http_error" | "timeout" | "network"; status?: number };

const DEFAULT_ORBIT_URL = "https://www.orbit-suite-crm.app";

export async function recordOrbitLead(
  lead: OrbitEnergLead,
  {
    env,
    fetchImpl = fetch,
    timeoutMs = 8_000,
  }: { env: Record<string, string | undefined>; fetchImpl?: typeof fetch; timeoutMs?: number },
): Promise<OrbitResult> {
  const secret = env.ORBIT_CRM_INGEST_SECRET?.trim();
  if (!secret) return { ok: false, reason: "not_configured" };
  const base = (env.ORBIT_CRM_URL?.trim() || DEFAULT_ORBIT_URL).replace(/\/+$/, "");

  let res: Response;
  try {
    res = await fetchImpl(`${base}/api/integrations/nordora-vital/energ`, {
      method: "POST",
      headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      redirect: "error",
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (err) {
    const name = err instanceof Error ? err.name : "";
    return { ok: false, reason: name === "TimeoutError" || name === "AbortError" ? "timeout" : "network" };
  }
  if (!res.ok) return { ok: false, reason: "http_error", status: res.status };
  return { ok: true };
}

/**
 * "€1,234.50", "1.234,50 €", "89,90 €" → 1234.5 / 1234.5 / 89.9. The order form formats
 * the estimate for the page locale, so the last "," or "." followed by 1–2 digits is the decimal.
 */
export function parseEurAmount(text: string | undefined): number | undefined {
  if (!text) return undefined;
  const raw = text.replace(/[^\d.,]/g, "");
  if (!raw) return undefined;
  const m = raw.match(/^(.*)[.,](\d{1,2})$/);
  const whole = (m ? m[1] : raw).replace(/[.,]/g, "");
  const n = Number(m ? `${whole}.${m[2]}` : whole);
  return Number.isFinite(n) && whole !== "" ? n : undefined;
}
