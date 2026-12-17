/**
 * Postal addresses for the enerG+ order and partner forms. Shared by the browser and the
 * server, so both check an address the same way. No zod here: this ships to the browser.
 */

/** ISO 3166-1 alpha-2 codes of inhabited countries and territories. */
export const COUNTRY_CODES = [
  "AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AR", "AS", "AT", "AU", "AW", "AX", "AZ",
  "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BL", "BM", "BN", "BO", "BQ", "BR",
  "BS", "BT", "BW", "BY", "BZ", "CA", "CC", "CD", "CF", "CG", "CH", "CI", "CK", "CL", "CM",
  "CN", "CO", "CR", "CU", "CV", "CW", "CX", "CY", "CZ", "DE", "DJ", "DK", "DM", "DO", "DZ",
  "EC", "EE", "EG", "EH", "ER", "ES", "ET", "FI", "FJ", "FK", "FM", "FO", "FR", "GA", "GB",
  "GD", "GE", "GF", "GG", "GH", "GI", "GL", "GM", "GN", "GP", "GQ", "GR", "GT", "GU", "GW",
  "GY", "HK", "HN", "HR", "HT", "HU", "ID", "IE", "IL", "IM", "IN", "IQ", "IR", "IS", "IT",
  "JE", "JM", "JO", "JP", "KE", "KG", "KH", "KI", "KM", "KN", "KP", "KR", "KW", "KY", "KZ",
  "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA", "MC", "MD", "ME",
  "MF", "MG", "MH", "MK", "ML", "MM", "MN", "MO", "MP", "MQ", "MR", "MS", "MT", "MU", "MV",
  "MW", "MX", "MY", "MZ", "NA", "NC", "NE", "NF", "NG", "NI", "NL", "NO", "NP", "NR", "NU",
  "NZ", "OM", "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PM", "PN", "PR", "PS", "PT", "PW",
  "PY", "QA", "RE", "RO", "RS", "RU", "RW", "SA", "SB", "SC", "SD", "SE", "SG", "SH", "SI",
  "SJ", "SK", "SL", "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SX", "SY", "SZ", "TC", "TD",
  "TG", "TH", "TJ", "TK", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ", "UA", "UG",
  "US", "UY", "UZ", "VA", "VC", "VE", "VG", "VI", "VU", "WF", "WS", "YE", "YT", "ZA", "ZM",
  "ZW",
] as const;
export type CountryCode = (typeof COUNTRY_CODES)[number];

/** Shown first in the country list: where most orders come from. */
export const PINNED_COUNTRIES: readonly CountryCode[] = ["DE", "AT", "CH", "LV", "LT", "EE"];

/** US states and DC, by USPS code. */
export const US_STATES = [
  ["AL", "Alabama"], ["AK", "Alaska"], ["AZ", "Arizona"], ["AR", "Arkansas"], ["CA", "California"],
  ["CO", "Colorado"], ["CT", "Connecticut"], ["DE", "Delaware"], ["DC", "District of Columbia"],
  ["FL", "Florida"], ["GA", "Georgia"], ["HI", "Hawaii"], ["ID", "Idaho"], ["IL", "Illinois"],
  ["IN", "Indiana"], ["IA", "Iowa"], ["KS", "Kansas"], ["KY", "Kentucky"], ["LA", "Louisiana"],
  ["ME", "Maine"], ["MD", "Maryland"], ["MA", "Massachusetts"], ["MI", "Michigan"], ["MN", "Minnesota"],
  ["MS", "Mississippi"], ["MO", "Missouri"], ["MT", "Montana"], ["NE", "Nebraska"], ["NV", "Nevada"],
  ["NH", "New Hampshire"], ["NJ", "New Jersey"], ["NM", "New Mexico"], ["NY", "New York"],
  ["NC", "North Carolina"], ["ND", "North Dakota"], ["OH", "Ohio"], ["OK", "Oklahoma"], ["OR", "Oregon"],
  ["PA", "Pennsylvania"], ["RI", "Rhode Island"], ["SC", "South Carolina"], ["SD", "South Dakota"],
  ["TN", "Tennessee"], ["TX", "Texas"], ["UT", "Utah"], ["VT", "Vermont"], ["VA", "Virginia"],
  ["WA", "Washington"], ["WV", "West Virginia"], ["WI", "Wisconsin"], ["WY", "Wyoming"],
] as const;
const US_STATE_CODES = new Set<string>(US_STATES.map(([code]) => code));

/** Countries without a postcode system: the postcode is optional there. */
const NO_POSTCODE = new Set<string>([
  "AE", "AG", "AO", "AW", "BF", "BI", "BJ", "BO", "BQ", "BS", "BW", "BZ", "CD", "CF", "CG", "CI",
  "CK", "CM", "CW", "DJ", "DM", "ER", "FJ", "GA", "GD", "GH", "GM", "GQ", "GY", "HK", "JM", "KI",
  "KM", "KN", "KP", "LY", "ML", "MO", "MR", "MW", "NR", "NU", "QA", "RW", "SB", "SC", "SL", "SR",
  "ST", "SX", "SY", "TD", "TG", "TK", "TL", "TO", "TT", "TV", "UG", "VU", "YE", "ZW",
]);

/** Countries that write the house number before the street ("12 High Street"). */
const NUMBER_FIRST = new Set<string>(["US", "CA", "GB", "IE", "AU", "NZ", "FR", "LU", "MY", "SG", "ZA", "IN", "PH"]);

export type AddressValue = {
  country: string;
  street: string;
  houseNumber: string;
  addressLine2?: string;
  postalCode?: string;
  city: string;
  state?: string;
};

/** The address fields a person must fix, in on-screen order. */
export type AddressField = "country" | "street" | "houseNumber" | "postalCode" | "city" | "state";
export const ADDRESS_FIELD_ORDER: readonly AddressField[] = ["country", "street", "houseNumber", "postalCode", "city", "state"];

export const isCountryCode = (code: string): code is CountryCode => (COUNTRY_CODES as readonly string[]).includes(code);
export const postcodeRequired = (country: string) => !NO_POSTCODE.has(country);
export const isUsState = (code: string) => US_STATE_CODES.has(code);

export function isValidPostcode(country: string, value: string): boolean {
  const v = value.trim();
  if (!v) return !postcodeRequired(country);
  if (country === "US") return /^\d{5}(-\d{4})?$/.test(v);
  // Letters, digits, spaces and hyphens: "10115", "LV-1010", "SW1A 1AA", "1010", "06-800".
  return /^[A-Za-z0-9][A-Za-z0-9 -]{1,10}$/.test(v);
}

/** The fields that are missing or invalid. Empty when the address can be used. */
export function addressProblems(a: AddressValue): AddressField[] {
  const out: AddressField[] = [];
  if (!isCountryCode(a.country)) out.push("country");
  if (!a.street.trim()) out.push("street");
  if (!a.houseNumber.trim()) out.push("houseNumber");
  if (!isValidPostcode(a.country, a.postalCode ?? "")) out.push("postalCode");
  if (!a.city.trim()) out.push("city");
  if (a.country === "US" ? !isUsState(a.state ?? "") : Boolean(a.state?.trim())) out.push("state");
  return out;
}

/**
 * Browser autofill puts "Hauptstraße 12" or "12 Main St" into the street field.
 * Splits off the house number so the person doesn't have to retype it.
 */
export function splitStreet(country: string, street: string): { street: string; houseNumber: string } | null {
  const s = street.trim();
  const num = String.raw`\d+[A-Za-z]?(?:\s?[-/]\s?\d+[A-Za-z]?)?`;
  const first = s.match(new RegExp(`^(${num})[\\s,]+(.+)$`));
  const last = s.match(new RegExp(`^(.+?)[\\s,]+(${num})$`));
  const pick = NUMBER_FIRST.has(country) ? first ?? null : last ?? null;
  if (!pick) return null;
  return NUMBER_FIRST.has(country)
    ? { houseNumber: pick[1], street: pick[2].trim() }
    : { street: pick[1].trim(), houseNumber: pick[2] };
}

export function countryName(code: string, locale = "en"): string {
  try {
    return new Intl.DisplayNames([locale, "en"], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}

/** The countries as `[code, name]`, pinned ones first, the rest by name in the page language. */
export function countryOptions(locale: string): { pinned: [CountryCode, string][]; rest: [CountryCode, string][] } {
  const names = new Intl.DisplayNames([locale, "en"], { type: "region" });
  const named = (c: CountryCode): [CountryCode, string] => [c, names.of(c) ?? c];
  const rest = COUNTRY_CODES.filter((c) => !PINNED_COUNTRIES.includes(c)).map(named);
  rest.sort((a, b) => a[1].localeCompare(b[1], locale));
  return { pinned: PINNED_COUNTRIES.map(named), rest };
}

/** The address as postal lines in the country's usual order, the country name in English last. */
export function formatAddressLines(a: AddressValue): string[] {
  const no = a.houseNumber.trim();
  const street = a.street.trim();
  const line1 = NUMBER_FIRST.has(a.country) ? `${no} ${street}` : `${street} ${no}`;
  const postal = a.postalCode?.trim() ?? "";
  const city = a.city.trim();
  let cityLine: string;
  if (a.country === "US") cityLine = `${city}, ${a.state ?? ""} ${postal}`;
  else if (a.country === "GB" || a.country === "IE") cityLine = [city, postal].filter(Boolean).join(" ");
  else cityLine = [postal, city].filter(Boolean).join(" ");
  return [line1.trim(), a.addressLine2?.trim() ?? "", cityLine.trim(), countryName(a.country, "en")].filter(Boolean);
}
