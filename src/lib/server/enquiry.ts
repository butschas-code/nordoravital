import { z } from "zod";
import { logEvent } from "./log";
import { clientIp, createRateLimiter, type RateLimiter } from "./rate-limit";
import { readJsonBody } from "./read-json";
import {
  confirmationHtml,
  confirmationText,
  ENQUIRY_CONFIRM,
  ORDER_CONFIRM,
  PARTNER_CONFIRM,
  teamEmailHtml,
} from "./email-templates";
import { parseEurAmount, recordOrbitLead, type OrbitEnergLead } from "./orbit-crm";
import { sendEmail, type EmailMessage } from "./send-email";
import {
  addressProblems,
  COUNTRY_CODES,
  countryName,
  formatAddressLines,
  type AddressValue,
} from "@/lib/energ-plus/address";
import { ENERG_PACKAGE } from "@/lib/energ-plus/catalog";

const name = z.string().trim().min(2).max(120);
const email = z.email().max(254);
const shortText = z.string().trim().max(200);
const longText = z.string().trim().max(5000);

export const contactSchema = z.object({
  name,
  professionalCategory: shortText.min(1),
  email,
  phone: z.string().trim().max(40).optional(),
  preferredContactMethod: z.enum(["email", "phone", "either"]),
  message: longText.min(10),
  languages: z.array(z.enum(["de", "en", "lv"])).min(1).max(3),
  consentContact: z.literal(true),
  source: z.literal("contact").optional(),
});

export const bookingSchema = z.object({
  name,
  email,
  phone: z.string().trim().max(40).optional(),
  date: shortText.optional(),
  message: longText.optional(),
  professionalCategory: shortText.optional(),
  sectorSlug: z.string().trim().max(80).optional(),
  sector: shortText.optional(),
  preferredStart: shortText.optional(),
  questions: longText.optional(),
  source: z.string().trim().max(80).optional(),
});

const personName = z.string().trim().min(1).max(80);

/** A postal address split into its parts. `state` is a USPS code, required for US addresses only. */
const addressShape = {
  country: z.enum(COUNTRY_CODES),
  street: z.string().trim().min(1).max(120),
  houseNumber: z.string().trim().min(1).max(20),
  addressLine2: z.string().trim().max(120).optional(),
  postalCode: z.string().trim().max(12).optional(),
  city: z.string().trim().min(1).max(80),
  state: z.string().trim().max(2).optional(),
};

/** Postcode format (ZIP in the US) and the US state: rules that depend on the country. */
function checkAddress(data: AddressValue, ctx: z.RefinementCtx) {
  for (const field of addressProblems(data)) {
    ctx.addIssue({ code: "custom", path: [field], message: `invalid ${field}` });
  }
}

export const ENERG_ORDER_PRODUCTS = ["power-socks-plus", "power-pants", "power-shirt"] as const;

export const energOrderSchema = z.object({
  firstName: personName,
  lastName: personName,
  email,
  phone: z.string().trim().max(40).optional(),
  ...addressShape,
  memberStatus: z.enum(["none", "member", "join"]),
  memberId: z.string().trim().max(40).optional(),
  items: z
    .array(
      z.object({
        product: z.enum(ENERG_ORDER_PRODUCTS),
        variant: z.string().trim().min(1).max(40),
        size: z.string().trim().min(1).max(10),
        quantity: z.number().int().min(1).max(20),
        bundle: z.boolean().optional(),
      }),
    )
    .max(12),
  /** The Performance Wear Package, chosen on its own or next to single items. */
  package: z
    .object({
      quantity: z.number().int().min(1).max(5),
      shirtColours: z.enum(ENERG_PACKAGE.shirtColours),
      shirtSize: z.string().trim().min(1).max(10),
      pantsSize: z.string().trim().min(1).max(10),
      socksSize: z.string().trim().min(1).max(10),
      socksColour: z.enum(ENERG_PACKAGE.sockColours),
    })
    .optional(),
  estimateEur: z.string().trim().max(40).optional(),
  message: longText.optional(),
  locale: z.enum(["en", "lv", "de", "tr"]),
  consent: z.literal(true),
}).superRefine((data, ctx) => {
  checkAddress(data, ctx);
  if (data.items.length === 0 && !data.package) ctx.addIssue({ code: "custom", path: ["items"], message: "no items" });
});

export const energMemberSchema = z.object({
  firstName: personName,
  lastName: personName,
  email,
  phone: z.string().trim().min(5).max(40),
  ...addressShape,
  birthYear: z.string().trim().regex(/^(19|20)\d{2}$/).optional(),
  interest: z.enum(["prices", "business", "unsure"]),
  language: z.enum(["en", "lv", "de", "tr"]),
  message: longText.optional(),
  locale: z.enum(["en", "lv", "de", "tr"]),
  consent: z.literal(true),
}).superRefine(checkAddress);

export type EnergOrder = z.infer<typeof energOrderSchema>;
export type EnergMember = z.infer<typeof energMemberSchema>;

export type ContactEnquiry = z.infer<typeof contactSchema>;
export type BookingEnquiry = z.infer<typeof bookingSchema>;

export function contactEmail(data: ContactEnquiry, from: string, to: string): EmailMessage {
  const rows: [string, string][] = [
    ["Name", data.name],
    ["Email", data.email],
    ...(data.phone ? ([["Phone", data.phone]] as [string, string][]) : []),
    ["Professional category", data.professionalCategory],
    ["Preferred contact", data.preferredContactMethod],
    ["Languages", data.languages.join(", ")],
    ["Message", data.message],
  ];
  return {
    from,
    to: [to],
    replyTo: data.email,
    subject: `[Nordora] ${data.name} — contact`,
    html: teamEmailHtml({ label: "New contact enquiry", name: data.name, email: data.email, phone: data.phone, summary: data.message, rows }),
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
  };
}

const BOOKING_LABELS: [keyof BookingEnquiry, string][] = [
  ["name", "Name"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["professionalCategory", "Professional category"],
  ["sector", "Sector"],
  ["sectorSlug", "Sector page"],
  ["date", "Preferred date"],
  ["preferredStart", "Preferred start"],
  ["message", "Message"],
  ["questions", "Questions"],
  ["source", "Form"],
];

export function bookingEmail(data: BookingEnquiry, from: string, to: string): EmailMessage {
  const rows = BOOKING_LABELS.flatMap(([key, label]) => {
    const value = data[key];
    return value ? ([[label, value]] as [string, string][]) : [];
  });
  return {
    from,
    to: [to],
    replyTo: data.email,
    subject: `[Nordora] ${data.name} — ${data.source ?? "booking"}`,
    html: teamEmailHtml({ label: `New ${data.source ?? "booking"} request`, name: data.name, email: data.email, phone: data.phone, rows }),
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
  };
}

const PRODUCT_NAMES: Record<(typeof ENERG_ORDER_PRODUCTS)[number], string> = {
  "power-socks-plus": "Power Socks Plus",
  "power-pants": "Power Pants",
  "power-shirt": "Power Shirt",
};

const INTEREST: Record<EnergMember["interest"], string> = {
  prices: "Buying for myself",
  business: "Sharing enerG+ and earning with it",
  unsure: "Not sure yet, wants to hear more",
};

const SUMMARY_WORDS: Record<EnergOrder["locale"], { set: string; size: string; total: string; pkg: string; pairs: string }> = {
  en: { set: "2-pair set", size: "size", total: "Indicative total, confirmed when we order together", pkg: "Performance Wear Package", pairs: "pairs" },
  de: { set: "2er-Set", size: "Größe", total: "Richtwert, Bestätigung bei der gemeinsamen Bestellung", pkg: "Performance-Wear-Paket", pairs: "Paar" },
  lv: { set: "2 pāru komplekts", size: "izmērs", total: "Orientējoša summa, apstiprināsim, pasūtot kopā", pkg: "Performance Wear komplekts", pairs: "pāri" },
  tr: { set: "2'li set", size: "beden", total: "Tahmini toplam, birlikte sipariş verirken onaylanır", pkg: "Performance Wear Paketi", pairs: "çift" },
};

const SHIRT_MIX: Record<(typeof ENERG_PACKAGE.shirtColours)[number], string> = {
  mixed: "1 × graphite-black + 1 × celadon-green",
  "graphite-black": "2 × graphite-black",
  "celadon-green": "2 × celadon-green",
};

function itemLines(data: EnergOrder, lang: EnergOrder["locale"] = "en") {
  const w = SUMMARY_WORDS[lang];
  const lines = data.items.map(
    (i) => `${i.quantity} × ${PRODUCT_NAMES[i.product]} · ${i.variant} · ${w.size} ${i.size}${i.bundle ? ` · ${w.set}` : ""}`,
  );
  const p = data.package;
  if (p) {
    const per = p.quantity > 1 ? ` (× ${p.quantity})` : "";
    lines.unshift(
      `${p.quantity} × ${w.pkg}:`,
      `  ${PRODUCT_NAMES["power-shirt"]} · ${SHIRT_MIX[p.shirtColours]} · ${w.size} ${p.shirtSize}${per}`,
      `  2 × ${PRODUCT_NAMES["power-pants"]} · black · ${w.size} ${p.pantsSize}${per}`,
      `  3 ${w.pairs} ${PRODUCT_NAMES["power-socks-plus"]} · ${p.socksColour} · ${w.size} ${p.socksSize}${per}`,
    );
  }
  return lines;
}

function orderSummary(data: EnergOrder, lang: EnergOrder["locale"] = "en") {
  const lines = itemLines(data, lang);
  if (data.estimateEur) lines.push(`${SUMMARY_WORDS[lang].total}: ${data.estimateEur}`);
  return lines.join("\n");
}

const SITE_INBOX = "info@nordoravital.com";

/** Confirmation to the customer, in the language of the page they ordered from. */
export function energOrderConfirmation(data: EnergOrder, from: string, inbox = SITE_INBOX): EmailMessage {
  const copy = ORDER_CONFIRM[data.locale];
  const summary = orderSummary(data, data.locale);
  return {
    from,
    to: [data.email],
    replyTo: inbox,
    subject: copy.subject,
    html: confirmationHtml(copy, data.locale, data.firstName, summary, true),
    text: confirmationText(copy, data.locale, data.firstName, summary),
  };
}

/** Confirmation to someone interested in sharing enerG+, in their page language. */
export function energMemberConfirmation(data: EnergMember, from: string, inbox = SITE_INBOX): EmailMessage {
  const copy = PARTNER_CONFIRM[data.locale];
  return {
    from,
    to: [data.email],
    replyTo: inbox,
    subject: copy.subject,
    html: confirmationHtml(copy, data.locale, data.firstName, undefined, true),
    text: confirmationText(copy, data.locale, data.firstName),
  };
}

/** Confirmation for the general contact form, in the first language they picked. */
export function contactConfirmation(data: ContactEnquiry, from: string, inbox = SITE_INBOX): EmailMessage {
  const lang = data.languages[0] ?? "en";
  const copy = ENQUIRY_CONFIRM[lang];
  const first = data.name.split(/\s+/)[0];
  return {
    from,
    to: [data.email],
    replyTo: inbox,
    subject: copy.subject,
    html: confirmationHtml(copy, lang, first),
    text: confirmationText(copy, lang, first),
  };
}

/** Confirmation for booking / pilot requests (no page language is sent, so English). */
export function bookingConfirmation(data: BookingEnquiry, from: string, inbox = SITE_INBOX): EmailMessage {
  const copy = ENQUIRY_CONFIRM.en;
  const first = data.name.split(/\s+/)[0];
  return {
    from,
    to: [data.email],
    replyTo: inbox,
    subject: copy.subject,
    html: confirmationHtml(copy, "en", first),
    text: confirmationText(copy, "en", first),
  };
}

export function energOrderEmail(data: EnergOrder, from: string, to: string): EmailMessage {
  const name = `${data.firstName} ${data.lastName}`;
  const items = itemLines(data).join("\n");
  const rows: [string, string][] = [
    ["Name", name],
    ["Email", data.email],
    ...(data.phone ? ([["Phone", data.phone]] as [string, string][]) : []),
    ["Delivery address", formatAddressLines(data).join("\n")],
    ["ECentra membership", data.memberStatus],
    ...(data.memberId ? ([["Member ID", data.memberId]] as [string, string][]) : []),
    ["Items", items],
    ...(data.estimateEur ? ([["Indicative total (EUR)", data.estimateEur]] as [string, string][]) : []),
    ["Language", data.locale],
    ...(data.message ? ([["Message", data.message]] as [string, string][]) : []),
  ];
  return {
    from,
    to: [to],
    replyTo: data.email,
    subject: `[enerG+ order] ${name} — ${[data.package ? "Performance Wear Package" : "", data.items.length ? `${data.items.length} item(s)` : ""].filter(Boolean).join(" + ")}`,
    html: teamEmailHtml({
      label: "New enerG+ order request",
      name,
      email: data.email,
      phone: data.phone,
      summary: orderSummary(data),
      rows,
      brand: "energ",
    }),
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
  };
}

export function energMemberEmail(data: EnergMember, from: string, to: string): EmailMessage {
  const name = `${data.firstName} ${data.lastName}`;
  const rows: [string, string][] = [
    ["Name", name],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Address", formatAddressLines(data).join("\n")],
    ...(data.birthYear ? ([["Year of birth", data.birthYear]] as [string, string][]) : []),
    ["Interest", data.interest],
    ["Call language", data.language],
    ...(data.message ? ([["Message", data.message]] as [string, string][]) : []),
  ];
  return {
    from,
    to: [to],
    replyTo: data.email,
    subject: `[enerG+ partner] ${name} — ${INTEREST[data.interest]}`,
    html: teamEmailHtml({
      label: "New enerG+ partner request",
      name,
      email: data.email,
      phone: data.phone,
      summary: `Interest: ${INTEREST[data.interest]}\nCall language: ${data.language.toUpperCase()}`,
      rows,
      brand: "energ",
    }),
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
  };
}

const MEMBER_STATUS: Record<EnergOrder["memberStatus"], string> = {
  none: "Not a member",
  member: "Already a member",
  join: "Wants to join",
};

/** Country name, city and the full address on one line, in the fields Orbit already has. */
function crmAddress(a: AddressValue) {
  return { country: countryName(a.country, "en"), city: a.city, address: formatAddressLines(a).join(", ") };
}

/** Each address part on its own, so the CRM can fill a structured address. */
function crmAddressDetails(a: AddressValue) {
  return {
    country_code: a.country,
    street: a.street,
    house_number: a.houseNumber,
    ...(a.addressLine2 ? { address_line2: a.addressLine2 } : {}),
    ...(a.postalCode ? { postal_code: a.postalCode } : {}),
    ...(a.state ? { state: a.state } : {}),
  };
}

/** The order as an Orbit CRM lead under Nordora Vital. */
export function energOrderCrmLead(data: EnergOrder): OrbitEnergLead {
  const lines = [...itemLines(data)];
  if (data.estimateEur) lines.push(`Indicative total: ${data.estimateEur}`);
  lines.push("", `ECentra membership: ${MEMBER_STATUS[data.memberStatus]}`);
  if (data.memberId) lines.push(`Member ID: ${data.memberId}`);
  if (data.message) lines.push("", `Message: ${data.message}`);
  return {
    kind: "energ-order",
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    phone: data.phone,
    ...crmAddress(data),
    locale: data.locale,
    summary: lines.join("\n"),
    estimatedValueEur: parseEurAmount(data.estimateEur),
    details: {
      ...crmAddressDetails(data),
      member_status: data.memberStatus,
      ...(data.memberId ? { member_id: data.memberId } : {}),
      item_count: data.items.reduce((n, i) => n + i.quantity, 0),
      ...(data.package ? { package: "performance-wear", package_quantity: data.package.quantity } : {}),
    },
  };
}

/** The membership request as an Orbit CRM lead under Nordora Vital. */
export function energMemberCrmLead(data: EnergMember): OrbitEnergLead {
  const lines = [`Interest: ${INTEREST[data.interest]}`, `Call language: ${data.language.toUpperCase()}`];
  if (data.birthYear) lines.push(`Year of birth: ${data.birthYear}`);
  if (data.message) lines.push("", `Message: ${data.message}`);
  return {
    kind: "energ-member",
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    phone: data.phone,
    ...crmAddress(data),
    locale: data.locale,
    summary: lines.join("\n"),
    details: { ...crmAddressDetails(data), interest: data.interest, call_language: data.language },
  };
}

export type EnquiryDeps = {
  env: Record<string, string | undefined>;
  fetchImpl?: typeof fetch;
  limiter: RateLimiter;
};

const NO_STORE = { "Cache-Control": "no-store, max-age=0" };

function json(body: unknown, status = 200, extra: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { ...NO_STORE, ...extra } });
}

/** Rate limit → size limit → schema → email. Everything before the last step has no side effect. */
export async function handleEnquiry<T>(
  request: Request,
  {
    kind,
    schema,
    toEmail,
    confirmEmail,
    crmLead,
    deps,
  }: {
    kind: "contact" | "booking" | "energ-order" | "energ-member";
    schema: z.ZodType<T>;
    toEmail: (data: T, from: string, to: string) => EmailMessage;
    /** Optional confirmation to the sender. Its failure never fails the request. */
    confirmEmail?: (data: T, from: string, inbox: string) => EmailMessage;
    /** Optional Orbit CRM lead. Recorded alongside the email; its failure never fails the request. */
    crmLead?: (data: T) => OrbitEnergLead;
    deps: EnquiryDeps;
  },
): Promise<Response> {
  const limited = deps.limiter.check(clientIp(request.headers));
  if (!limited.ok) {
    logEvent("warn", `${kind}.rate_limited`);
    return json({ ok: false, error: "rate_limited" }, 429, {
      "Retry-After": String(limited.retryAfterSeconds),
    });
  }

  const body = await readJsonBody(request);
  if (!body.ok) {
    logEvent("warn", `${kind}.rejected`, { reason: body.error });
    return json({ ok: false, error: body.error }, body.status);
  }

  const parsed = schema.safeParse(body.value);
  if (!parsed.success) {
    // Field paths only: issue messages never carry the submitted values.
    const fields = parsed.error.issues.map((i) => i.path.join(".")).join(",");
    logEvent("warn", `${kind}.invalid`, { fields });
    // Top-level field names (never values), so the form can point at the field to fix.
    const invalid = [...new Set(parsed.error.issues.map((i) => String(i.path[0] ?? "")).filter(Boolean))];
    return json({ ok: false, error: "invalid_payload", fields: invalid }, 400);
  }

  const { env } = deps;

  // Started now so the CRM records the request even if the email step fails.
  const crm = crmLead ? recordCrm(kind, crmLead(parsed.data), deps) : Promise.resolve(false);
  const done = async (res: Response) => {
    await crm;
    return res;
  };

  const apiKey = env.RESEND_API_KEY;
  if (!apiKey) {
    if (env.NODE_ENV === "development") {
      logEvent("info", `${kind}.dev_not_sent`);
      return done(json({ ok: true, dev: true }));
    }
    logEvent("error", `${kind}.email_not_configured`);
    return done(json({ ok: false, error: "email_not_configured" }, 503));
  }

  const to = env.CONTACT_EMAIL_TO || "info@nordoravital.com";
  const from = env.CONTACT_EMAIL_FROM || "Nordora Vital <onboarding@resend.dev>";
  const result = await sendEmail(toEmail(parsed.data, from, to), {
    apiKey,
    fetchImpl: deps.fetchImpl,
  });
  if (!result.ok) {
    logEvent("error", `${kind}.email_failed`, { reason: result.reason, status: result.status });
    // The request is safe in Orbit CRM: tell the sender it arrived instead of asking them to retry.
    if (await crm) return json({ ok: true, delivered: "crm" });
    return done(json({ ok: false, error: "email_failed" }, 502));
  }

  logEvent("info", `${kind}.sent`);

  if (confirmEmail) {
    const confirmed = await sendEmail(confirmEmail(parsed.data, from, to), {
      apiKey,
      fetchImpl: deps.fetchImpl,
    });
    if (confirmed.ok) logEvent("info", `${kind}.confirmation_sent`);
    else logEvent("warn", `${kind}.confirmation_failed`, { reason: confirmed.reason, status: confirmed.status });
  }

  return done(json({ ok: true }));
}

/** True once the lead is stored in Orbit CRM. */
async function recordCrm(kind: string, lead: OrbitEnergLead, deps: EnquiryDeps): Promise<boolean> {
  const result = await recordOrbitLead(lead, { env: deps.env, fetchImpl: deps.fetchImpl });
  if (result.ok) logEvent("info", `${kind}.crm_recorded`);
  else if (result.reason === "not_configured") logEvent("warn", `${kind}.crm_not_configured`);
  else logEvent("error", `${kind}.crm_failed`, { reason: result.reason, status: result.status });
  return result.ok;
}

/** 5 enquiries per IP per 10 minutes, per server instance. */
export function enquiryLimiter() {
  return createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });
}
