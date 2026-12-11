import { getOriginForSurface } from "@/lib/domains";
import { ENERG_PRODUCT_IDS, ENERG_PRODUCTS } from "@/lib/energ-plus/catalog";
import { en as energEn } from "@/lib/energ-plus/copy/en";
import { FALLBACK_RATE, myrToEur } from "@/lib/energ-plus/currency";
import { journalEn } from "@/lib/energ-plus/journal/en";
import { JOURNAL_SLUGS } from "@/lib/energ-plus/journal/types";
import { ROOT_INDEXABLE_ORIGIN } from "@/lib/seo";

export const dynamic = "force-static";

const PRO = getOriginForSurface("pro");
const HOME = getOriginForSurface("home");
const ROOT = ROOT_INDEXABLE_ORIGIN;

const PRODUCT_LINES = ENERG_PRODUCT_IDS.map((id) => {
  const p = ENERG_PRODUCTS[id];
  const c = energEn.products[id];
  const prices = [...new Set(p.variants.map((v) => v.retailMyr))]
    .map((myr) => `RM ${myr} (about EUR ${myrToEur(myr, FALLBACK_RATE).toFixed(2)})`)
    .join(" / ");
  const colours = p.variants.map((v) => energEn.colours[v.colour]).join(", ");
  const fabric = p.composition.map((x) => `${x.percent}% ${x.part}`).join(", ");
  return `- enerG+ ${c.name}: ${c.answer} Fabric: ${fabric}. Colours: ${colours}. Sizes: ${p.sizes.join(", ")}. Retail price: ${prices}.`;
}).join("\n");

const JOURNAL_LINKS = JOURNAL_SLUGS.map(
  (slug) => `- [${journalEn[slug].title}](${ROOT}/en/journal/${slug}): ${journalEn[slug].description}`,
).join("\n");

// Wording follows PRODUCT.md and docs/energ-plus-plan.md: wellbeing positioning only, no medical claims.
const BODY = `# Nordora Vital

> Nordora Vital SIA (Ādaži, Latvia) is the parent brand for two wellbeing ranges: sanza (in-room PEMF wellbeing systems; Nordora Vital is the sanza partner for Latvia and the Baltics) and enerG+ (graphene wellness wear by ECentra, offered in Europe by Nordora Vital as an independent ECentra member). sanza is an in-room wellbeing system that combines PEMF, structured frequency programmes and targeted applicators to support comfort, calm and relaxation. It complements professional care and is not a medical treatment, diagnostic tool or replacement for clinical work.

The site is available in English, German, Latvian and Russian (/en, /de, /lv, /ru). The enerG+ pages and the journal are available in English, German, Latvian and Turkish (/en, /de, /lv, /tr).

## For professionals (${PRO})

- [Overview](${PRO}/en): sanza for clinics, therapists, physiotherapists, dentists, spas and sports facilities
- [How it works](${PRO}/en/how-it-works): technologies, applicators and programmes
- [Offers](${PRO}/en/offers): packages for practices
- [Professionals by sector](${PRO}/en/professionals/sectors)
- [Comparisons](${PRO}/en/compare): sanza next to other PEMF systems, red light and cold plunge
- [Pilot programme](${PRO}/en/pilot)
- [Contact and demo requests](${PRO}/en/contact)

## For home use (${HOME})

- [Overview](${HOME}/en)
- [How it works](${HOME}/en/how-it-works)
- [Programmes](${HOME}/en/programs)
- [FAQ](${HOME}/en/faq)

## enerG+ wellness wear (${ROOT})

enerG+ is a wellness-wear range by ECentra (Malaysia), available in the EU through Nordora Vital SIA (Ādaži, Latvia), an independent ECentra member that advises customers and places their orders with ECentra on their behalf. Nordora Vital is not a stockist or distributor. It is everyday clothing, not a medical device, and is not intended to diagnose, treat or prevent any condition. Nordora Vital describes how the garments feel and what is built into them; it makes no health claims.

What is built in:
- Graphene in the yarn (not a coating). Graphene conducts heat very well, so warmth spreads evenly; when warmed by the body it re-emits far-infrared energy back towards the skin. Ordinary warm clothing only insulates; a graphene fabric is an active, emissive textile.
- Soft, flat terahertz patches bonded into each garment: two at the shoulder points below the collar (Power Shirt), two at the lower back waistband (Power Pants), one in the sole of each sock (Power Socks Plus). Terahertz is the non-ionising band between microwaves and infrared (0.1 to 10 THz).
- Antibacterial, odour-resistant finish or lining; silky, cool-touch, breathable, lightweight knit with a soft, close fit.
- How wearers describe it: more energised through the day, relaxed neck and shoulders, legs that feel light, rest that feels deeper (the garments can be worn overnight), fresh all day. Made for work, home, travel and long flights, walking, exercise and sleep.

Products (retail prices; ECentra sets prices in Malaysian ringgit, euro amounts are indicative at the ECB reference rate of ${FALLBACK_RATE.date}; the site shows the live ECB rate):
${PRODUCT_LINES}

Ordering: there is no web shop. Visitors send an order request at ${ROOT}/en/energ-plus/order; Nordora Vital confirms availability, the euro price and delivery personally by email, and payment is only taken after the customer confirms. Delivery across the EU. Replies in English, German, Latvian and Turkish. People who enjoy enerG+ and want to recommend it can become ECentra sales partners through Nordora Vital (${ROOT}/en/energ-plus/membership). Seller of record: Nordora Vital SIA, Vēja iela 4-2, Ādaži, LV-2164, Latvia, info@nordoravital.com.

Pages (also in German /de, Latvian /lv and Turkish /tr):
- [enerG+ overview](${ROOT}/en/energ-plus): the range, the benefits and how the fabric works
- [Power Socks Plus](${ROOT}/en/energ-plus/power-socks-plus): graphene socks with a terahertz patch in the sole
- [Power Pants](${ROOT}/en/energ-plus/power-pants): graphene leggings with reinforced graphene zones and two terahertz patches at the back waistband
- [Power Shirt](${ROOT}/en/energ-plus/power-shirt): graphene T-shirt with an antibacterial honeycomb lining and two terahertz patches at the shoulders
- [Technology](${ROOT}/en/energ-plus/technology): graphene, far infrared and terahertz explained, what research says (with sources), glossary and what we do not claim
- [How to wear](${ROOT}/en/energ-plus/how-to-wear): routines for work, travel, training and sleep, first week, layering, care
- [Size guide](${ROOT}/en/energ-plus/size-guide)
- [FAQ](${ROOT}/en/energ-plus/faq)
- [Order request](${ROOT}/en/energ-plus/order) and [Become an ECentra partner](${ROOT}/en/energ-plus/membership)

## Journal (${ROOT}/en/journal)

${JOURNAL_LINKS}

## Company

- [Nordora Vital](${ROOT})
- [Imprint](${PRO}/en/imprint)
- [Privacy policy](${PRO}/en/privacy)
- Contact: info@nordoravital.com
`;

export function GET() {
  return new Response(BODY, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
