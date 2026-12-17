import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  energOrderConfirmation,
  energOrderEmail,
  energOrderSchema,
  handleEnquiry,
  type EnergOrder,
} from "@/lib/server/enquiry";
import { createRateLimiter } from "@/lib/server/rate-limit";

const order: EnergOrder = {
  firstName: "Anna",
  lastName: "Berg",
  email: "anna@example.com",
  country: "DE", street: "Hauptstraße", houseNumber: "12", postalCode: "10115", city: "Berlin",
  memberStatus: "none",
  items: [{ product: "power-socks-plus", variant: "Black", size: "M", quantity: 2 }],
  locale: "de",
  consent: true,
};

function post(body: unknown) {
  return new Request("http://localhost/api/energ-order", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.7" },
    body: JSON.stringify(body),
  });
}

let fetchImpl: ReturnType<typeof vi.fn>;
beforeEach(() => {
  for (const level of ["info", "warn", "error"] as const) vi.spyOn(console, level).mockImplementation(() => {});
});

function run(env = { NODE_ENV: "production", RESEND_API_KEY: "re_test" }) {
  return handleEnquiry(post(order), {
    kind: "energ-order",
    schema: energOrderSchema,
    toEmail: energOrderEmail,
    confirmEmail: energOrderConfirmation,
    deps: { env, fetchImpl: fetchImpl as unknown as typeof fetch, limiter: createRateLimiter({ limit: 5, windowMs: 60_000 }) },
  });
}

describe("sender confirmation", () => {
  it("emails the team first, then the customer in their page language", async () => {
    fetchImpl = vi.fn(async () => Response.json({ id: "x" }));
    const res = await run();
    expect(res.status).toBe(200);
    expect(fetchImpl).toHaveBeenCalledTimes(2);
    const team = JSON.parse(fetchImpl.mock.calls[0][1].body);
    const customer = JSON.parse(fetchImpl.mock.calls[1][1].body);
    expect(team.to).toEqual(["info@nordoravital.com"]);
    expect(team.reply_to).toBe("anna@example.com");
    expect(team.html).toContain("Power Socks Plus");
    expect(customer.to).toEqual(["anna@example.com"]);
    expect(customer.reply_to).toBe("info@nordoravital.com");
    expect(customer.subject).toContain("Bestellanfrage");
    expect(customer.html).toContain("Vielen Dank, Anna.");
    expect(customer.html).toContain("enerG");
    expect(customer.html).toContain('lang="de"');
  });

  it("still answers ok when only the confirmation fails", async () => {
    let n = 0;
    fetchImpl = vi.fn(async () => (++n === 1 ? Response.json({ id: "x" }) : new Response("no", { status: 500 })));
    const res = await run();
    expect(res.status).toBe(200);
    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });

  it("escapes what the customer typed", () => {
    const msg = energOrderConfirmation({ ...order, firstName: "<b>Eve</b>" }, "from@x.co");
    expect(msg.html).not.toContain("<b>Eve</b>");
  });
});
