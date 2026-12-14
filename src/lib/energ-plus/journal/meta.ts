import type { JournalArticleMeta, JournalSlug } from "./types";

const L = "/images/energ-plus/lifestyle";

const NOBEL = { label: "Nobel Prize in Physics 2010 (graphene)", url: "https://www.nobelprize.org/prizes/physics/2010/summary/" };
const MANCHESTER = { label: "University of Manchester: the discovery of graphene", url: "https://www.graphene.manchester.ac.uk/learn/discovery-of-graphene/" };
const FIR_REVIEW = { label: "Vatansever & Hamblin (2012): Far infrared radiation, its biological effects and medical applications", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3699878/" };
const FIR_PAJAMAS = { label: "Pilot RCT: Improving sleep with far-infrared-emitting pajamas (2023)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10002002/" };
const FIR_BLANKET = { label: "Study: far-infrared blanket and sleep, blood pressure and vascular health (2024)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11417803/" };
const THZ = { label: "Terahertz radiation (overview)", url: "https://en.wikipedia.org/wiki/Terahertz_radiation" };
const WHO_ACTIVITY = { label: "WHO fact sheet: physical activity", url: "https://www.who.int/news-room/fact-sheets/detail/physical-activity" };
const WHO_GUIDELINES = { label: "WHO guidelines on physical activity and sedentary behaviour (2020)", url: "https://www.who.int/publications/i/item/9789240015128" };
const NHS_VARICOSE = { label: "NHS: varicose veins", url: "https://www.nhs.uk/conditions/varicose-veins/" };
const NHS_DVT = { label: "NHS: deep vein thrombosis (DVT)", url: "https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/" };
const NHS_RAYNAUD = { label: "NHS: Raynaud's phenomenon", url: "https://www.nhs.uk/conditions/raynauds/" };
const WHO_TRAVEL = { label: "WHO: travel and health", url: "https://www.who.int/news-room/questions-and-answers/item/travel-and-health" };

export const JOURNAL_META: Record<JournalSlug, JournalArticleMeta> = {
  "what-is-graphene-clothing": {
    slug: "what-is-graphene-clothing",
    published: "2026-12-11",
    updated: "2026-12-11",
    minutes: 6,
    image: `${L}/fabric-macro-v3.webp`,
    products: ["power-shirt", "power-pants", "power-socks-plus"],
    sources: [NOBEL, MANCHESTER, FIR_REVIEW],
  },
  "far-infrared-clothing-what-science-says": {
    slug: "far-infrared-clothing-what-science-says",
    published: "2026-12-11",
    updated: "2026-12-11",
    minutes: 7,
    image: `${L}/evening-sofa-v3.webp`,
    products: ["power-pants", "power-socks-plus"],
    sources: [FIR_REVIEW, FIR_PAJAMAS, FIR_BLANKET],
  },
  "terahertz-patch-in-clothing": {
    slug: "terahertz-patch-in-clothing",
    published: "2026-12-11",
    updated: "2026-12-11",
    minutes: 5,
    image: `${L}/socks-detail-v3.webp`,
    products: ["power-socks-plus", "power-shirt"],
    sources: [THZ],
  },
  "calf-muscle-pump-everyday-movement": {
    slug: "calf-muscle-pump-everyday-movement",
    published: "2026-12-11",
    updated: "2026-12-11",
    minutes: 6,
    image: `${L}/park-walk-v3.webp`,
    products: ["power-pants", "power-socks-plus"],
    sources: [WHO_ACTIVITY, WHO_GUIDELINES, NHS_VARICOSE],
  },
  "warm-feet-baltic-winter": {
    slug: "warm-feet-baltic-winter",
    published: "2026-12-11",
    updated: "2026-12-11",
    minutes: 5,
    image: `${L}/winter-window-v3.webp`,
    products: ["power-socks-plus"],
    sources: [NHS_RAYNAUD, WHO_ACTIVITY],
  },
  "long-flights-and-long-days": {
    slug: "long-flights-and-long-days",
    published: "2026-12-11",
    updated: "2026-12-11",
    minutes: 6,
    image: `${L}/socks-travel-v3.webp`,
    products: ["power-socks-plus", "power-pants"],
    sources: [WHO_TRAVEL, NHS_DVT, WHO_GUIDELINES],
  },
  "wellness-wear-vs-compression-wear": {
    slug: "wellness-wear-vs-compression-wear",
    published: "2026-12-11",
    updated: "2026-12-11",
    minutes: 5,
    image: `${L}/band-forest-friends-v3.webp`,
    products: ["power-pants", "power-socks-plus"],
    sources: [NHS_VARICOSE, NHS_DVT],
  },
  "graphene-socks": {
    slug: "graphene-socks",
    published: "2026-12-14",
    updated: "2026-12-14",
    minutes: 4,
    image: `${L}/hero-socks-v3.webp`,
    products: ["power-socks-plus"],
    sources: [NOBEL, MANCHESTER, THZ],
  },
};
