import Image from "@/components/photo";
import { coverFocus } from "@/lib/energ-plus/scenes";
import { Reveal } from "@/components/motion/reveal";
import { SizeUnitToggle } from "@/components/energ-plus/energ-unit-toggle";
import {
  COLOUR_SWATCH,
  ENERG_PRODUCTS,
  SIZE_CHARTS,
  type EnergProductId,
} from "@/lib/energ-plus/catalog";
import type { EnergCopy, QA } from "@/lib/energ-plus/copy/types";
import {
  formatEur,
  formatMyr,
  formatRateDate,
  myrToEur,
  type MyrEurRate,
} from "@/lib/energ-plus/currency";
import { ENERG_PATHS, energHref } from "@/lib/energ-plus";

export const energFocus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--e-celadon-deep)]";

/** Primary: dark pill with a slowly turning living-colour ring and a light sweep on hover. */
export const energBtnDark = `btn-live inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-semibold text-white ${energFocus}`;
/** Primary on photographs and dark bands: the same ring around a white pill. */
export const energBtnBright = `btn-live btn-live--light inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-7 text-[1rem] font-semibold text-[var(--e-ink)] ${energFocus}`;
export const energBtnLight = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--e-ink)]/15 bg-white/70 px-6 text-[0.95rem] font-semibold text-[var(--e-ink)] backdrop-blur transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:border-[var(--e-ink)]/40 hover:shadow-[0_14px_30px_-18px_rgba(23,38,31,0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${energFocus}`;
/** Secondary on photographs. */
export const energBtnGlass = `inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-white/40 bg-[#17261f]/35 px-6 text-[1rem] font-semibold text-white transition-colors duration-300 hover:bg-[#17261f]/55 ${energFocus.replace("var(--e-celadon-deep)", "white")}`;

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  id,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  id?: string;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className="max-w-[46rem]">
      {eyebrow ? <p className="energ-eyebrow">{eyebrow}</p> : null}
      <Tag
        id={id}
        className={`energ-display mt-3 text-[var(--e-ink)] ${
          Tag === "h1" ? "text-[clamp(2.4rem,6vw,4.6rem)]" : "text-[clamp(2.1rem,4.4vw,3.6rem)]"
        }`}
      >
        {title}
      </Tag>
      {lead ? <p className="mt-5 text-[1.08rem] leading-[1.7] text-[var(--e-muted)]">{lead}</p> : null}
    </Reveal>
  );
}

/** Small four-point spark: a quiet bullet icon instead of numbers. */
export function Spark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 20 20" className={className}>
      <path d="M10 1.5c.6 4.4 2.6 6.9 8.5 8.5-5.9 1.6-7.9 4.1-8.5 8.5-.6-4.4-2.6-6.9-8.5-8.5 5.9-1.6 7.9-4.1 8.5-8.5Z" fill="currentColor" />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Euro first, with the ringgit source price and the conversion date in brackets:
 * "€86.18 (RM 388.00 at the ECB rate of 10 December 2026)".
 */
export function EurPrice({
  myr,
  rate,
  locale,
  copy,
  strong = false,
  compact = false,
}: {
  myr: number;
  rate: MyrEurRate;
  locale: string;
  copy: EnergCopy;
  strong?: boolean;
  /** Drop the date, keep "(RM 388.00)", for tight spots like product cards. */
  compact?: boolean;
}) {
  const bracket = compact
    ? formatMyr(myr, locale)
    : copy.price.converted.replace("{myr}", formatMyr(myr, locale)).replace("{date}", formatRateDate(rate.date, locale));
  return (
    <>
      <span className={strong ? "font-semibold text-[var(--e-ink)]" : "text-[var(--e-ink)]"}>
        {formatEur(myrToEur(myr, rate), locale)}
      </span>{" "}
      <span className="whitespace-normal text-[0.84em] font-normal text-[var(--e-muted)]">({bracket})</span>
    </>
  );
}

/** Lowest retail price of a product, in MYR. */
export function lowestRetailMyr(id: EnergProductId) {
  return Math.min(...ENERG_PRODUCTS[id].variants.map((v) => v.retailMyr));
}

export function ProductCard({
  id,
  locale,
  copy,
  rate,
  priority = false,
}: {
  id: EnergProductId;
  locale: string;
  copy: EnergCopy;
  rate: MyrEurRate;
  priority?: boolean;
}) {
  const product = ENERG_PRODUCTS[id];
  const pc = copy.products[id];
  const href = energHref(locale, ENERG_PATHS.product(id));
  const from = lowestRetailMyr(id);
  return (
    <article className="group flex flex-col">
      <a href={href} className={`energ-zoom lift relative block overflow-hidden rounded-[24px] bg-[var(--e-soft)] ${energFocus}`}>
        <div className="relative aspect-[4/5]">
          <Image
            src={product.images.lifestyle}
            alt={pc.imageAlts[0]}
            fill
            priority={priority}
            sizes="(max-width: 767px) 92vw, (max-width: 1279px) 46vw, 420px"
            className={`object-cover ${coverFocus(product.images.lifestyle)}`}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(0deg,rgba(47,125,107,0.35),transparent)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />
          <span
            aria-hidden
            className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-white text-[var(--e-ink)] opacity-0 shadow-lg transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
          >
            <Arrow />
          </span>
        </div>
      </a>
      <div className="mt-5">
        <div>
          <h3 className="font-heading text-[1.4rem] font-bold tracking-tight text-[var(--e-ink)]">
            <a href={href} className={energFocus}>
              <span className="text-[var(--e-celadon-deep)]">enerG+</span> {pc.name}
            </a>
          </h3>
          <p className="mt-1.5 text-[0.98rem] leading-relaxed text-[var(--e-muted)]">{pc.summary}</p>
        </div>
      </div>
      <p className="mt-3 text-[0.95rem] text-[var(--e-ink)] first-letter:uppercase">
        <span className="text-[var(--e-muted)]">{copy.price.from} </span>
        <EurPrice myr={from} rate={rate} locale={locale} copy={copy} strong compact />
      </p>
    </article>
  );
}

export function RateNote({ copy, rate, locale }: { copy: EnergCopy; rate: MyrEurRate; locale: string }) {
  const template = rate.live ? copy.price.note : copy.price.fallbackNote;
  const text = template
    .replace("{date}", formatRateDate(rate.date, locale))
    .replace("{rate}", rate.rate.toFixed(4));
  return (
    <p className="text-[0.84rem] leading-relaxed text-[var(--e-muted)]">
      {text} {copy.price.vatNote}
    </p>
  );
}

/** Price list for one product: every variant, retail and member, MYR and indicative EUR. */
export function PriceList({
  id,
  copy,
  rate,
  locale,
}: {
  id: EnergProductId;
  copy: EnergCopy;
  rate: MyrEurRate;
  locale: string;
}) {
  const product = ENERG_PRODUCTS[id];
  return (
    <div className="divide-y divide-[var(--e-line)] rounded-[16px] border border-[var(--e-line)]">
      {product.variants.map((v) => (
        <div key={v.id} className="p-4">
          <p className="flex items-center gap-2 font-medium text-[var(--e-ink)]">
            <span
              aria-hidden
              className="h-3.5 w-3.5 rounded-full border border-black/10"
              style={{ background: COLOUR_SWATCH[v.colour] }}
            />
            {copy.colours[v.colour]}
          </p>
          <p className="mt-3 text-[0.8rem] text-[var(--e-muted)]">{copy.price.retail}</p>
          <p className="mt-0.5 text-[1.05rem] font-semibold text-[var(--e-ink)]">
            {formatEur(myrToEur(v.retailMyr, rate), locale)}{" "}
            <span className="text-[0.82rem] font-normal text-[var(--e-muted)]">({formatMyr(v.retailMyr, locale)})</span>
          </p>
        </div>
      ))}
    </div>
  );
}

export function FaqList({ items, headingLevel = "h3" }: { items: QA[]; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <div className="divide-y divide-[var(--e-line)] border-y border-[var(--e-line)]">
      {items.map((item) => (
        <details key={item.q} className="group py-1">
          <summary
            className={`flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-3 [&::-webkit-details-marker]:hidden ${energFocus}`}
          >
            <H className="font-heading text-[1.08rem] font-semibold text-[var(--e-ink)]">{item.q}</H>
            <span
              aria-hidden
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[var(--e-line)] text-[var(--e-ink)] transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="max-w-[70ch] pb-5 text-[1rem] leading-[1.7] text-[var(--e-muted)]">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

const th = "px-2.5 py-3 text-left font-semibold text-[var(--e-ink)] sm:px-4";
const td = "px-2.5 py-3 text-[var(--e-muted)] sm:px-4";

/** Unit spans follow <html data-energ-unit>, set by SizeUnitToggle: cm by default, inches on "in". */
const UNIT_CM = "in-data-[energ-unit=in]:hidden";
const UNIT_IN = "hidden in-data-[energ-unit=in]:inline";

/** A centimetre value or range ("23–27"), shown in cm or inches depending on the unit switch. */
function Len({ cm }: { cm: string | number }) {
  const inches = String(cm).replace(/\d+(?:\.\d+)?/g, (n) => String(Math.round((Number(n) / 2.54) * 10) / 10));
  return (
    <>
      <span className={UNIT_CM}>{cm}</span>
      <span className={UNIT_IN}>{inches}</span>
    </>
  );
}

function TableFrame({
  caption,
  toggle,
  children,
}: {
  caption: string;
  toggle: { label: string; cm: string; inch: string };
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex justify-end p-3">
        <SizeUnitToggle copy={toggle} />
      </div>
      <div className="overflow-x-auto rounded-[16px] border border-[var(--e-line)]">
        <table className="w-full border-collapse text-[0.88rem] sm:text-[0.95rem]">
          <caption className="sr-only">{caption}</caption>
          {children}
        </table>
      </div>
    </div>
  );
}

export function SizeTable({ kind, copy }: { kind: "socks" | "pants" | "shirt"; copy: EnergCopy }) {
  const h = copy.sizes.headers;
  const ut = copy.sizes.unitToggle;
  const u = (
    <>
      <span className={UNIT_CM}>{copy.sizes.unit}</span>
      <span className={UNIT_IN}>{ut.inch}</span>
    </>
  );
  if (kind === "socks") {
    return (
      <TableFrame caption={copy.sizes.socksTitle} toggle={ut}>
        <thead className="bg-[var(--e-soft)]">
          <tr>
            <th scope="col" className={th}>{h.size}</th>
            <th scope="col" className={th}>{h.eu}</th>
            <th scope="col" className={th}>{h.uk}</th>
            <th scope="col" className={th}>{h.foot} ({u})</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--e-line)]">
          {SIZE_CHARTS.socks.map((r) => (
            <tr key={r.size}>
              <th scope="row" className={th}>{r.size}</th>
              <td className={td}>{r.eu}</td>
              <td className={td}>{r.uk}</td>
              <td className={td}><Len cm={r.footCm} /></td>
            </tr>
          ))}
        </tbody>
      </TableFrame>
    );
  }
  if (kind === "pants") {
    return (
      <TableFrame caption={copy.sizes.pantsTitle} toggle={ut}>
        <thead className="bg-[var(--e-soft)]">
          <tr>
            <th scope="col" className={th}>{h.size}</th>
            <th scope="col" className={th}>{h.hip} ({u})</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--e-line)]">
          {SIZE_CHARTS.pants.map((r) => (
            <tr key={r.size}>
              <th scope="row" className={th}>{r.size}</th>
              <td className={td}><Len cm={r.hipCm} /></td>
            </tr>
          ))}
        </tbody>
      </TableFrame>
    );
  }
  return (
    <TableFrame caption={copy.sizes.shirtTitle} toggle={ut}>
      <thead className="bg-[var(--e-soft)]">
        <tr>
          <th scope="col" className={th}>{h.size}</th>
          <th scope="col" className={th}>{h.chest} ({u})</th>
          <th scope="col" className={th}>{h.length} ({u})</th>
          <th scope="col" className={th}>{h.armhole} ({u})</th>
          <th scope="col" className={th}>{h.sleeve} ({u})</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[var(--e-line)]">
        {SIZE_CHARTS.shirt.map((r) => (
          <tr key={r.size}>
            <th scope="row" className={th}>{r.size}</th>
            <td className={td}><Len cm={r.chest} /></td>
            <td className={td}><Len cm={r.length} /></td>
            <td className={td}><Len cm={r.armhole} /></td>
            <td className={td}><Len cm={r.sleeve} /></td>
          </tr>
        ))}
      </tbody>
    </TableFrame>
  );
}

export function FeatureGrid({ items, columns = 2 }: { items: { title: string; body: string }[]; columns?: 2 | 3 | 4 }) {
  const cols = columns === 4 ? "lg:grid-cols-4" : columns === 3 ? "lg:grid-cols-3" : "";
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${cols}`}>
      {items.map((item, i) => (
        <Reveal as="li" key={item.title} delay={(i % 4) * 0.08} className="h-full">
          <div className="lift group relative h-full overflow-hidden rounded-[24px] border border-white/70 bg-white/90 p-6 shadow-[0_20px_50px_-36px_rgba(23,38,31,0.35)] sm:p-7">
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#46624f,#9fb5a2)] opacity-70 transition-opacity duration-500 group-hover:opacity-100"
            />
            <span
              aria-hidden
              className="grid h-11 w-11 place-items-center rounded-full bg-[linear-gradient(135deg,#eef3ef,#e2ebe5)] text-[var(--e-celadon-deep)]"
            >
              <Spark />
            </span>
            <h3 className="mt-4 font-heading text-[1.2rem] font-semibold text-[var(--e-ink)]">{item.title}</h3>
            <p className="mt-2 text-[0.98rem] leading-[1.65] text-[var(--e-muted)]">{item.body}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

/**
 * The partner path in its own band, away from the buy buttons: easy to find, never competing
 * with an order. Used on the hub and every product page.
 */
export function PartnerBand({ copy, locale, id = "energ-partner" }: { copy: EnergCopy; locale: string; id?: string }) {
  const m = copy.membership;
  return (
    <section aria-labelledby={id} className="grain band-deep relative isolate overflow-hidden py-14 text-white sm:py-16">
      <Container className="grid items-center gap-6 lg:grid-cols-[1.4fr_auto] lg:gap-16">
        <div>
          <p className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-[#c9dccb]">{m.eyebrow}</p>
          <h2 id={id} className="energ-display mt-3 text-[clamp(1.8rem,3.6vw,2.8rem)]">
            {m.title}
          </h2>
          <p className="mt-4 max-w-[60ch] text-[1.05rem] leading-[1.7] text-white/80">{m.lead}</p>
        </div>
        <a href={energHref(locale, ENERG_PATHS.membership)} className={`${energBtnBright} w-fit`}>
          {copy.ui.memberCta} <Arrow />
        </a>
      </Container>
    </section>
  );
}
