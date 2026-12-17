import { describe, expect, it } from "vitest";
import { getEnergCopy, getJournal } from "@/lib/energ-plus";
import { ENERG_PACKAGE, ENERG_PRODUCT_IDS, ENERG_PRODUCTS, packageSinglesMyr, SIZE_CHARTS } from "@/lib/energ-plus/catalog";
import { en } from "@/lib/energ-plus/copy/en";
import { formatEur, formatMyr, myrToEur, parseRateResponse } from "@/lib/energ-plus/currency";
import { journalEn } from "@/lib/energ-plus/journal/en";
import { JOURNAL_META } from "@/lib/energ-plus/journal/meta";
import { JOURNAL_SLUGS } from "@/lib/energ-plus/journal/types";
import { energMemberSchema, energOrderSchema } from "@/lib/server/enquiry";
import { existsSync } from "node:fs";
import { join } from "node:path";

const LOCALES = ["en", "lv", "de", "tr"] as const;

/** Collects every string in an object, so wording rules can scan all copy at once. */
function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => strings(v, out));
  return out;
}

/** Same keys and array lengths at every level. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object")
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]));
  return typeof value;
}

describe("MYR → EUR conversion", () => {
  it("parses the Frankfurter response and rejects anything else", () => {
    expect(parseRateResponse({ amount: 1, base: "MYR", date: "2026-12-10", rates: { EUR: 0.22214 } })).toEqual({
      rate: 0.22214,
      date: "2026-12-10",
      live: true,
    });
    expect(parseRateResponse({ rates: {} })).toBeNull();
    expect(parseRateResponse({ rates: { EUR: -1 }, date: "2026-12-10" })).toBeNull();
    expect(parseRateResponse(null)).toBeNull();
  });

  it("converts to cents and formats both currencies", () => {
    const rate = { rate: 0.22214, date: "2026-12-10", live: true };
    expect(myrToEur(388, rate)).toBe(86.19);
    expect(formatEur(86.19, "de")).toMatch(/86,19\s?€/);
    expect(formatMyr(388, "en")).toMatch(/RM\s?388/);
  });
});

describe("enerG+ catalog", () => {
  it("has member prices below retail and images that exist", () => {
    for (const id of ENERG_PRODUCT_IDS) {
      const p = ENERG_PRODUCTS[id];
      for (const v of p.variants) expect(v.memberMyr, `${id}/${v.id}`).toBeLessThan(v.retailMyr);
      for (const src of [...p.images.gallery, p.images.pack, p.images.lifestyle]) {
        expect(existsSync(join(process.cwd(), "public", src)), src).toBe(true);
      }
    }
    expect(SIZE_CHARTS.pants).toHaveLength(7);
  });

  it("has a cover image and sources for every journal article", () => {
    for (const slug of JOURNAL_SLUGS) {
      const meta = JOURNAL_META[slug];
      expect(existsSync(join(process.cwd(), "public", meta.image)), slug).toBe(true);
      expect(meta.sources.length, slug).toBeGreaterThan(0);
    }
  });
});

describe("enerG+ copy in every language", () => {
  it("matches the English structure", () => {
    for (const locale of LOCALES) {
      expect(shape(getEnergCopy(locale)), locale).toEqual(shape(en));
      const journal = Object.fromEntries(getJournal(locale).map(({ meta: _meta, ...a }) => [a.slug, a]));
      expect(shape(journal), locale).toEqual(shape(journalEn));
    }
  });

  it("is translated (no English hub copy left in lv, de or tr)", () => {
    for (const locale of ["lv", "de", "tr"]) {
      const copy = getEnergCopy(locale);
      expect(copy.hub.title, locale).not.toBe(en.hub.title);
      expect(copy.disclaimer, locale).not.toBe(en.disclaimer);
      expect(getJournal(locale)[0].title, locale).not.toBe(journalEn[JOURNAL_SLUGS[0]].title);
    }
  });

  it("keeps meta descriptions within search-snippet length", () => {
    for (const locale of LOCALES) {
      const copy = getEnergCopy(locale);
      const metas = [copy.hub.meta, copy.technology.meta, copy.howToWear.meta, copy.faq.meta, copy.order.meta, copy.membership.meta, copy.sizes.meta, copy.journal.meta, ...ENERG_PRODUCT_IDS.map((id) => copy.products[id].meta)];
      for (const m of metas) {
        expect(m.description.length, `${locale}: ${m.title}`).toBeLessThanOrEqual(175);
        expect(m.title.length, `${locale}: ${m.title}`).toBeLessThanOrEqual(75);
      }
    }
  });

  // EU UCPD / German HWG: enerG+ is clothing. These phrases would turn a comfort statement into a
  // health claim. Negated uses ("does not treat") are allowed, so each pattern targets the claim form.
  const BANNED: Record<(typeof LOCALES)[number], RegExp[]> = {
    en: [/\b(cures?|heals?|treats?) (pain|varicose|diabetes|disease|arthritis|insomnia)/i, /\bimproves? (blood )?circulation\b/i, /\brelieves? pain\b/i, /\bpain relief\b/i, /\bclinically proven\b/i, /\bmenstrual\b/i, /\bcellulite\b/i, /\bboosts? (your )?immun/i],
    de: [/\bheilt (Schmerz|Krampfadern|Venen|Arthrose|Schlaf)/i, /\b(enerG\+|Graphen-\w+) heilt\b/i, /\blindert (Schmerz|Beschwerden)/i, /\bfördert die Durchblutung\b/i, /\bklinisch (bewiesen|belegt)\b/i, /\bCellulite\b/i, /\bMenstruation/i],
    lv: [/\bārstē\b/i, /\bdziedē\b/i, /\buzlabo asinsriti\b/i, /\bklīniski pierādīt/i, /\bcelulīt/i],
    // Turkish: \b is ASCII-only in JS, so patterns use explicit word boundaries via spaces/anchors.
    tr: [/tedavi eder\b/i, /(?:^|\s)iyileştirir(?:\s|\.|,|$)/i, /kan dolaşımını (iyileştir|artır|güçlendir)/i, /ağrıyı (giderir|azaltır|dindirir)/i, /klinik olarak kanıtlan/i, /selülit/i, /şifa/i, /bağışıklığı? (güçlendir|artır)/i],
  };

  it("makes no medical or health claims", () => {
    for (const locale of LOCALES) {
      const text = strings([getEnergCopy(locale), getJournal(locale).map(({ meta: _m, ...a }) => a)]).join("\n");
      for (const pattern of BANNED[locale]) expect(text, `${locale} ${pattern}`).not.toMatch(pattern);
    }
  });
});

describe("enerG+ order and membership requests", () => {
  const person = { firstName: "Anna", lastName: "Bērziņa", email: "anna@example.com", country: "LV", street: "Brīvības iela", houseNumber: "21", postalCode: "LV-1010", city: "Rīga", consent: true };

  it("accepts a valid order and rejects empty or oversized ones", () => {
    const order = {
      ...person,
      memberStatus: "none",
      items: [{ product: "power-pants", variant: "black", size: "L", quantity: 3 }],
      locale: "lv",
    };
    expect(energOrderSchema.safeParse(order).success).toBe(true);
    expect(energOrderSchema.safeParse({ ...order, items: [] }).success).toBe(false);
    expect(energOrderSchema.safeParse({ ...order, items: [{ ...order.items[0], quantity: 50 }] }).success).toBe(false);
    expect(energOrderSchema.safeParse({ ...order, items: [{ ...order.items[0], product: "power-hat" }] }).success).toBe(false);
    expect(energOrderSchema.safeParse({ ...order, consent: false }).success).toBe(false);
  });

  it("accepts the Performance Wear Package on its own and needs its sizes", () => {
    const pkg = { quantity: 1, shirtColours: "mixed", shirtSize: "L", pantsSize: "XL", socksSize: "L", socksColour: "black" };
    const order = { ...person, memberStatus: "none", items: [], package: pkg, locale: "en" };
    expect(energOrderSchema.safeParse(order).success).toBe(true);
    expect(energOrderSchema.safeParse({ ...order, package: undefined }).success).toBe(false);
    expect(energOrderSchema.safeParse({ ...order, package: { ...pkg, pantsSize: "" } }).success).toBe(false);
    expect(energOrderSchema.safeParse({ ...order, package: { ...pkg, shirtColours: "pink" } }).success).toBe(false);
  });

  it("prices the package below the same pieces bought singly", () => {
    expect(packageSinglesMyr()).toBe(2154);
    expect(ENERG_PACKAGE.priceMyr).toBeLessThan(packageSinglesMyr());
  });

  it("requires a phone number and a plausible birth year for membership", () => {
    const member = { ...person, phone: "+371 20000000", interest: "prices", language: "lv", locale: "lv" };
    expect(energMemberSchema.safeParse(member).success).toBe(true);
    expect(energMemberSchema.safeParse({ ...member, phone: "" }).success).toBe(false);
    expect(energMemberSchema.safeParse({ ...member, birthYear: "1975" }).success).toBe(true);
    expect(energMemberSchema.safeParse({ ...member, birthYear: "75" }).success).toBe(false);
  });
});
