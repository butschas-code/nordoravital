import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  energMemberCrmLead,
  energMemberEmail,
  energMemberSchema,
  energOrderCrmLead,
  energOrderEmail,
  energOrderSchema,
  handleEnquiry,
  type EnergMember,
  type EnergOrder,
} from "@/lib/server/enquiry";
import { parseEurAmount, recordOrbitLead } from "@/lib/server/orbit-crm";
import { createRateLimiter } from "@/lib/server/rate-limit";

const order: EnergOrder = {
  firstName: "Anna",
  lastName: "Berzina",
  email: "anna@example.com",
  country: "LV", street: "Brīvības iela", houseNumber: "21", postalCode: "LV-1010", city: "Rīga",
  memberStatus: "join",
  items: [{ product: "power-socks-plus", variant: "Black", size: "M", quantity: 2, bundle: true }],
  estimateEur: "89,90 €",
  locale: "lv",
  consent: true,
};

const member: EnergMember = {
  firstName: "Jonas",
  lastName: "Weber",
  email: "jonas@example.com",
  phone: "+49 170 0000000",
  country: "DE", street: "Hauptstraße", houseNumber: "12", postalCode: "10115", city: "Berlin",
  interest: "business",
  language: "de",
  locale: "de",
  consent: true,
};

const ORBIT = "https://www.orbit-suite-crm.app/api/integrations/nordora-vital/energ";
const env = { NODE_ENV: "production", RESEND_API_KEY: "re_test", ORBIT_CRM_INGEST_SECRET: "orbit_secret" };

let fetchImpl: ReturnType<typeof vi.fn>;
let logs: string[];

function post(body: unknown) {
  return new Request("http://localhost/api/energ-order", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.20" },
    body: JSON.stringify(body),
  });
}

function runOrder(body: unknown, e: Record<string, string | undefined> = env) {
  return handleEnquiry(post(body), {
    kind: "energ-order",
    schema: energOrderSchema,
    toEmail: energOrderEmail,
    crmLead: energOrderCrmLead,
    deps: { env: e, fetchImpl: fetchImpl as unknown as typeof fetch, limiter: createRateLimiter({ limit: 5, windowMs: 60_000 }) },
  });
}

const orbitCalls = () => fetchImpl.mock.calls.filter(([url]) => url === ORBIT);

beforeEach(() => {
  fetchImpl = vi.fn(async (url: string) =>
    url === ORBIT ? Response.json({ ok: true, leadId: "l1" }) : Response.json({ id: "email_1" }),
  );
  logs = [];
  for (const level of ["info", "warn", "error"] as const) {
    vi.spyOn(console, level).mockImplementation((line: string) => {
      logs.push(String(line));
    });
  }
});

describe("Orbit CRM recording", () => {
  it("records a valid enerG+ order under Nordora Vital with the shared secret", async () => {
    const res = await runOrder(order);
    expect(res.status).toBe(200);
    expect(orbitCalls()).toHaveLength(1);
    const [, init] = orbitCalls()[0];
    expect(init.headers.Authorization).toBe("Bearer orbit_secret");
    const lead = JSON.parse(init.body);
    expect(lead).toMatchObject({
      kind: "energ-order",
      email: "anna@example.com",
      estimatedValueEur: 89.9,
      details: { member_status: "join", item_count: 2 },
    });
    expect(lead.summary).toContain("Power Socks Plus");
    expect(lead.summary).toContain("Wants to join");
    expect(logs.join("\n")).toContain("energ-order.crm_recorded");
  });

  it("never fails the visitor's request when Orbit is down", async () => {
    fetchImpl.mockImplementation(async (url: string) =>
      url === ORBIT ? new Response("boom", { status: 500 }) : Response.json({ id: "email_1" }),
    );
    const res = await runOrder(order);
    expect(res.status).toBe(200);
    expect(logs.join("\n")).toContain("energ-order.crm_failed");
    expect(logs.join("\n")).not.toContain("anna@example.com");
  });

  it("still records the lead when the team email fails, and tells the buyer it arrived", async () => {
    fetchImpl.mockImplementation(async (url: string) =>
      url === ORBIT ? Response.json({ ok: true }) : new Response("no", { status: 500 }),
    );
    const res = await runOrder(order);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, delivered: "crm" });
    expect(orbitCalls()).toHaveLength(1);
    expect(logs.join("\n")).toContain("energ-order.email_failed");
  });

  it("asks the buyer to retry only when neither the email nor Orbit has the request", async () => {
    fetchImpl.mockImplementation(async () => new Response("no", { status: 500 }));
    const res = await runOrder(order);
    expect(res.status).toBe(502);
    expect(await res.json()).toMatchObject({ ok: false, error: "email_failed" });
  });

  it("names the rejected fields, never their values, so the form can point at them", async () => {
    const res = await runOrder({ ...order, email: "jürgen.müller@web.de" });
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body).toEqual({ ok: false, error: "invalid_payload", fields: ["email"] });
    expect(JSON.stringify(body)).not.toContain("müller");
  });

  it("skips Orbit without a secret, and never for invalid payloads", async () => {
    await runOrder(order, { NODE_ENV: "production", RESEND_API_KEY: "re_test" });
    expect(orbitCalls()).toHaveLength(0);
    expect(logs.join("\n")).toContain("energ-order.crm_not_configured");
    await runOrder({ ...order, email: "nope" });
    expect(orbitCalls()).toHaveLength(0);
  });

  it("maps a membership request", async () => {
    const res = await handleEnquiry(post(member), {
      kind: "energ-member",
      schema: energMemberSchema,
      toEmail: energMemberEmail,
      crmLead: energMemberCrmLead,
      deps: { env, fetchImpl: fetchImpl as unknown as typeof fetch, limiter: createRateLimiter({ limit: 5, windowMs: 60_000 }) },
    });
    expect(res.status).toBe(200);
    const lead = JSON.parse(orbitCalls()[0][1].body);
    expect(lead).toMatchObject({ kind: "energ-member", phone: "+49 170 0000000", details: { interest: "business", call_language: "de" } });
    expect(lead.summary).toContain("Sharing enerG+");
  });

  it("uses ORBIT_CRM_URL when set", async () => {
    await recordOrbitLead(energMemberCrmLead(member), {
      env: { ORBIT_CRM_INGEST_SECRET: "s", ORBIT_CRM_URL: "https://crm.test/" },
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });
    expect(fetchImpl.mock.calls[0][0]).toBe("https://crm.test/api/integrations/nordora-vital/energ");
  });
});

describe("parseEurAmount", () => {
  it.each([
    ["€1,234.50", 1234.5],
    ["1.234,50 €", 1234.5],
    ["89,90 €", 89.9],
    ["€1,234", 1234],
    ["€ 45", 45],
    ["", undefined],
    ["—", undefined],
  ])("%s → %s", (text, value) => {
    expect(parseEurAmount(text)).toBe(value);
  });
});
