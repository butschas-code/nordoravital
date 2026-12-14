import { describe, expect, it } from "vitest";
import { LIVE_ROOT_SECTIONS, ROOT_SECTIONS, resolveRootPath, rootPageHref } from "@/lib/root-site";
import { getRootHomeCopy } from "@/lib/root-site-content";
import { pageMetadata } from "@/lib/page-metadata";

describe("resolveRootPath (nordoravital.com)", () => {
  it("serves the localized homepage from the internal namespace", () => {
    expect(resolveRootPath("/lv", "en")).toEqual({ kind: "rewrite", locale: "lv", internalPath: "/lv/gateway" });
    expect(resolveRootPath("/ru", "en")).toEqual({ kind: "rewrite", locale: "ru", internalPath: "/ru/gateway" });
  });

  it("sends deck-only Turkish to English", () => {
    expect(resolveRootPath("/tr", "lv")).toEqual({ kind: "redirect", location: "/en", status: 301 });
  });

  it("never exposes the internal namespace", () => {
    expect(resolveRootPath("/de/gateway", "en")).toEqual({ kind: "redirect", location: "/de", status: 301 });
    expect(resolveRootPath("/en/gateway/energ-plus", "en")).toEqual({
      kind: "redirect",
      location: "/en/energ-plus",
      status: 301,
    });
  });

  it("serves the live enerG+ and journal sections from the internal namespace", () => {
    expect(resolveRootPath("/en/energ-plus", "lv")).toEqual({
      kind: "rewrite",
      locale: "en",
      internalPath: "/en/gateway/energ-plus",
    });
    expect(resolveRootPath("/lv/energ-plus/power-pants", "en")).toEqual({
      kind: "rewrite",
      locale: "lv",
      internalPath: "/lv/gateway/energ-plus/power-pants",
    });
    expect(resolveRootPath("/de/journal/what-is-graphene-clothing", "en")).toEqual({
      kind: "rewrite",
      locale: "de",
      internalPath: "/de/gateway/journal/what-is-graphene-clothing",
    });
  });

  it("adds the locale to unprefixed live sections", () => {
    expect(resolveRootPath("/energ-plus", "lv")).toEqual({ kind: "redirect", location: "/lv/energ-plus", status: 301 });
  });

  it("serves enerG+ and the journal in Turkish but not in Russian", () => {
    expect(resolveRootPath("/tr/energ-plus", "en")).toEqual({
      kind: "rewrite",
      locale: "tr",
      internalPath: "/tr/gateway/energ-plus",
    });
    expect(resolveRootPath("/tr/journal", "lv")).toEqual({ kind: "rewrite", locale: "tr", internalPath: "/tr/gateway/journal" });
    expect(resolveRootPath("/ru/energ-plus/power-pants", "en")).toEqual({
      kind: "redirect",
      location: "/en/energ-plus/power-pants",
      status: 301,
    });
    expect(resolveRootPath("/energ-plus", "ru")).toEqual({ kind: "redirect", location: "/en/energ-plus", status: 301 });
    // The homepage keeps its own languages: Russian yes, Turkish no.
    expect(resolveRootPath("/ru", "en")).toEqual({ kind: "rewrite", locale: "ru", internalPath: "/ru/gateway" });
    expect(resolveRootPath("/tr", "en")).toEqual({ kind: "redirect", location: "/en", status: 301 });
  });

  it("links to English when an enerG+ page has no version in the visitor's language", () => {
    expect(rootPageHref("ru", "energ-plus/order")).toMatch(/^\/en\//);
    expect(rootPageHref("tr", "energ-plus")).toMatch(/^\/tr\//);
    expect(rootPageHref("ru", "")).toMatch(/^\/ru/);
  });

  it("keeps planned umbrella sections on the root domain, landing on the homepage section", () => {
    for (const section of Object.keys(ROOT_SECTIONS).filter((s) => !LIVE_ROOT_SECTIONS.includes(s as never))) {
      expect(resolveRootPath(`/en/${section}`, "en")?.kind, section).toBe("redirect");
    }
    expect(resolveRootPath("/en/about", "en")).toEqual({ kind: "redirect", location: "/en#about", status: 307 });
  });

  it("leaves professional and homeuse paths to the cross-domain redirects", () => {
    expect(resolveRootPath("/en/offers", "en")).toBeNull();
    expect(resolveRootPath("/en/home/faq", "en")).toBeNull();
    expect(resolveRootPath("/tr/deck", "en")).toBeNull();
    expect(resolveRootPath("/how-it-works", "en")).toBeNull();
  });
});

describe("umbrella homepage metadata", () => {
  it("uses the requested title and a localized canonical with hreflang", () => {
    const copy = getRootHomeCopy("en");
    expect(copy.metaTitle).toBe("Nordora Vital | Sanza and enerG+ in Latvia and Europe");
    expect(copy.metaDescription.length).toBeLessThanOrEqual(170);
    const meta = pageMetadata({ surface: "root", locale: "lv", path: "", title: "t", description: "d" });
    expect(meta.alternates?.canonical).toBe("https://www.nordoravital.com/lv");
    expect(meta.alternates?.languages).toMatchObject({
      en: "https://www.nordoravital.com/en",
      lv: "https://www.nordoravital.com/lv",
      de: "https://www.nordoravital.com/de",
      ru: "https://www.nordoravital.com/ru",
      "x-default": "https://www.nordoravital.com/en",
    });
  });

  it("has complete copy in every site language, with no English left in Latvian or German", () => {
    const en = getRootHomeCopy("en");
    for (const locale of ["lv", "de", "ru"]) {
      const copy = getRootHomeCopy(locale);
      expect(copy.hero.title, locale).not.toBe(en.hero.title);
      expect(copy.pathways.pro.body, locale).not.toBe(en.pathways.pro.body);
      expect(copy.range.products.map((p) => p.description), locale).not.toEqual(
        en.range.products.map((p) => p.description),
      );
      expect(copy.about.disclosure, locale).not.toBe(en.about.disclosure);
      expect(copy.contact.form.errors.consent, locale).not.toBe(en.contact.form.errors.consent);
      expect(copy.footer.legalLinks.cookieSettings, locale).not.toBe(en.footer.legalLinks.cookieSettings);
    }
  });

  it("never shows a price for enerG+ products", () => {
    for (const locale of ["en", "lv", "de", "ru"]) {
      const text = JSON.stringify(getRootHomeCopy(locale).range);
      expect(text, locale).not.toMatch(/(€|EUR|RM\s?\d)/);
    }
  });
});

describe("umbrella enquiry form payload", () => {
  it("passes the contact API schema in every site language", async () => {
    const { contactSchema } = await import("@/lib/server/enquiry");
    const { buildRootEnquiryPayload } = await import("@/components/root-site/root-enquiry-payload");
    for (const locale of ["en", "lv", "de", "ru"]) {
      const payload = buildRootEnquiryPayload({
        locale,
        topic: "energ",
        product: "Power Pants",
        name: "  Test Person ",
        email: "test@example.com",
        message: "Which size would fit me?",
      });
      expect(contactSchema.safeParse(payload).success, locale).toBe(true);
      expect(payload.professionalCategory).toContain("Power Pants");
    }
  });
});

describe("enerG+ scope", () => {
  it("does not mention Diamond Power Gel in any language", () => {
    for (const locale of ["en", "lv", "de", "ru"]) {
      expect(JSON.stringify(getRootHomeCopy(locale)), locale).not.toMatch(/power\s?gel/i);
    }
  });
});

describe("Organization schema social profiles", async () => {
  const { organizationJsonLd, ENERG_SOCIAL_PROFILES } = await import("@/lib/seo");
  it("links the enerG+ profiles and the EU only when asked (umbrella site)", () => {
    const root = organizationJsonLd("https://www.nordoravital.com", "d", { sameAs: ENERG_SOCIAL_PROFILES, servesEu: true });
    expect(root.sameAs).toEqual([...ENERG_SOCIAL_PROFILES]);
    expect(root.areaServed.at(-1)).toEqual({ "@type": "AdministrativeArea", name: "European Union" });
    const pro = organizationJsonLd("https://pro.nordoravital.com", "d");
    expect("sameAs" in pro).toBe(false);
    expect(pro.areaServed).toHaveLength(3);
  });
});
