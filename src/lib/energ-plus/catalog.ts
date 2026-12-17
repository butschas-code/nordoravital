/**
 * enerG+ product facts. Source: ECentra's product listings and packaging (scraped 2026-12-11,
 * copies in `Website/References/energ-plus/`). Language-neutral data only; copy lives in
 * `copy/*.ts`. Prices are ECentra's Malaysian ringgit list prices; the site converts them to
 * euro at the ECB reference rate and labels the result as indicative.
 */

export const ENERG_PRODUCT_IDS = ["power-socks-plus", "power-pants", "power-shirt"] as const;
export type EnergProductId = (typeof ENERG_PRODUCT_IDS)[number];

export type EnergColourId = "black" | "grey" | "graphite-black" | "celadon-green";

export type EnergVariant = {
  /** Variant key used in order requests. */
  id: string;
  colour: EnergColourId;
  /** ECentra list price for non-members, MYR. */
  retailMyr: number;
  /** ECentra member price, MYR. */
  memberMyr: number;
  /** Optional multi-buy offer published by ECentra. */
  /** Member set offer from the ECentra back office, e.g. 2 pairs for RM 798. */
  bundle?: { qty: number; memberMyr: number };
};

export type EnergProduct = {
  id: EnergProductId;
  /** Composition exactly as ECentra lists it. */
  composition: { part: string; percent: number }[];
  variants: EnergVariant[];
  sizes: readonly string[];
  /** Number of terahertz discs built into the garment (per sock for socks). */
  discs: number;
  images: {
    lifestyle: string;
    lifestyleAlt?: string;
    gallery: string[];
    /** Inside-out detail: the graphene print and discs are inside the garment, not visible when worn. */
    inside?: string;
    pack: string;
  };
};

export const COLOUR_SWATCH: Record<EnergColourId, string> = {
  black: "#1d1e20",
  grey: "#8a8d91",
  "graphite-black": "#26282b",
  "celadon-green": "#9fb5a2",
};

const L = "/images/energ-plus/lifestyle";

export const ENERG_PRODUCTS: Record<EnergProductId, EnergProduct> = {
  "power-socks-plus": {
    id: "power-socks-plus",
    composition: [
      { part: "Nylon", percent: 80 },
      { part: "LYCRA®", percent: 20 },
    ],
    variants: [
      { id: "black", colour: "black", retailMyr: 158, memberMyr: 138 },
      { id: "grey", colour: "grey", retailMyr: 158, memberMyr: 138 },
    ],
    sizes: ["M", "L", "XL"],
    discs: 1,
    images: {
      lifestyle: `${L}/socks-kitchen-v3.webp`,
      gallery: [`${L}/socks-kitchen-v3.webp`, `${L}/socks-travel-v3.webp`, `${L}/socks-detail-v3.webp`, `${L}/socks-desk-v3.webp`],
      pack: `${L}/socks-detail-v3.webp`,
    },
  },
  "power-pants": {
    id: "power-pants",
    composition: [
      { part: "Nylon", percent: 75 },
      { part: "Elastane", percent: 25 },
    ],
    variants: [
      { id: "black", colour: "black", retailMyr: 420, memberMyr: 388 },
    ],
    sizes: ["M", "L", "XL", "2XL", "3XL", "4XL", "5XL"],
    discs: 2,
    images: {
      lifestyle: `${L}/pants-yoga-v3.webp`,
      gallery: [`${L}/pants-yoga-v3.webp`, `${L}/pants-forest-v3.webp`, `${L}/pants-nordic-walk-v3.webp`, `${L}/pants-inside-v3.webp`],
      inside: `${L}/pants-inside-v3.webp`,
      pack: `${L}/pants-inside-v3.webp`,
    },
  },
  "power-shirt": {
    id: "power-shirt",
    composition: [
      { part: "Nylon", percent: 87 },
      { part: "Elastane", percent: 13 },
    ],
    variants: [
      { id: "graphite-black", colour: "graphite-black", retailMyr: 420, memberMyr: 388 },
      { id: "celadon-green", colour: "celadon-green", retailMyr: 420, memberMyr: 388 },
    ],
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    discs: 2,
    images: {
      lifestyle: `${L}/shirt-run-v3.webp`,
      gallery: [`${L}/shirt-run-v3.webp`, `${L}/shirt-terrace-v3.webp`, `${L}/shirt-gym-v3.webp`, `${L}/shirt-cycling-v3.webp`, `${L}/shirt-inside-v3.webp`],
      pack: `${L}/shirt-inside-v3.webp`,
      inside: `${L}/shirt-inside-v3.webp`,
    },
  },
};

/** Size charts, in centimetres, as published by ECentra. */
export const SIZE_CHARTS = {
  /** `eu` is a standard UK→EU shoe-size conversion of ECentra's UK ranges, for buyers who only know their EU size. */
  socks: [
    { size: "M", uk: "4–7", eu: "37–40½", footCm: "23–27" },
    { size: "L", uk: "7–11", eu: "40½–46", footCm: "26–30" },
    { size: "XL", uk: "10–13", eu: "44½–48", footCm: "28–31" },
  ],
  pants: [
    { size: "M", hipCm: "88–95" },
    { size: "L", hipCm: "96–103" },
    { size: "XL", hipCm: "104–112" },
    { size: "2XL", hipCm: "113–121" },
    { size: "3XL", hipCm: "122–130" },
    { size: "4XL", hipCm: "131–140" },
    { size: "5XL", hipCm: "141–150" },
  ],
  /** Shirt: half chest (flat, armpit to armpit), length, armhole, sleeve. */
  shirt: [
    { size: "S", chest: 48, length: 63, armhole: 21.75, sleeve: 19 },
    { size: "M", chest: 50, length: 65, armhole: 22.5, sleeve: 19.5 },
    { size: "L", chest: 52, length: 67, armhole: 23.25, sleeve: 20 },
    { size: "XL", chest: 54, length: 69, armhole: 24, sleeve: 20.5 },
    { size: "2XL", chest: 56, length: 71, armhole: 24.75, sleeve: 21 },
    { size: "3XL", chest: 58, length: 73, armhole: 25.5, sleeve: 21.5 },
  ],
} as const;

export const ENERG_LIFESTYLE = {
  hero: `${L}/hub-hero-v3.webp`,
  evening: `${L}/evening-sofa-v3.webp`,
  winter: `${L}/winter-window-v3.webp`,
  parkWalk: `${L}/park-walk-v3.webp`,
  macro: `${L}/fabric-macro-v3.webp`,
  travel: `${L}/travel-flatlay-v3.webp`,
  desk: `${L}/socks-desk-v3.webp`,
} as const;

export function isEnergProductId(value: string): value is EnergProductId {
  return (ENERG_PRODUCT_IDS as readonly string[]).includes(value);
}

/**
 * The Performance Wear Package: 2 Power Shirts, 2 Power Pants and 3 pairs of Power Socks Plus
 * (the socks free). Our customer price, RM 1,499; the ECentra registration that comes with it is
 * set up with the buyer personally in the order call.
 */
export const ENERG_PACKAGE = {
  id: "performance-package",
  priceMyr: 1499,
  contents: { "power-shirt": 2, "power-pants": 2, "power-socks-plus": 3 } as const satisfies Record<EnergProductId, number>,
  /** Shirt colour mixes the buyer can choose. */
  shirtColours: ["mixed", "graphite-black", "celadon-green"] as const,
  sockColours: ["black", "grey"] as const,
};
export type EnergPackageShirtColours = (typeof ENERG_PACKAGE.shirtColours)[number];
export type EnergPackageSockColour = (typeof ENERG_PACKAGE.sockColours)[number];

/** What the package's pieces cost when bought one by one at retail prices, MYR. */
export function packageSinglesMyr(): number {
  return (Object.entries(ENERG_PACKAGE.contents) as [EnergProductId, number][]).reduce(
    (sum, [id, qty]) => sum + ENERG_PRODUCTS[id].variants[0].retailMyr * qty,
    0,
  );
}
