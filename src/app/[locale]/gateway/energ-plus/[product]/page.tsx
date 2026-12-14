import type { Metadata } from "next";
import Image from "@/components/photo";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import {
  Arrow,
  Container,
  FaqList,
  PriceList,
  ProductCard,
  RateNote,
  SizeTable,
  energBtnBright,
  PartnerBand,
  energBtnDark,
  energBtnGlass,
  energFocus,
} from "@/components/energ-plus/energ-parts";
import { EnergBuyBox } from "@/components/energ-plus/energ-buy-box";
import { EnergHero, LivingSection, ParallaxBand } from "@/components/energ-plus/energ-hero";
import { DiscMark } from "@/components/energ-plus/energ-story";
import { CountUp, Magnetic } from "@/components/motion/living";
import { Reveal } from "@/components/motion/reveal";
import { EnergShell } from "@/components/energ-plus/energ-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { ENERG_LOCALES } from "@/i18n/routing";
import { ENERG_PATHS, energHref, getEnergCopy } from "@/lib/energ-plus";
import {
  COLOUR_SWATCH,
  ENERG_LIFESTYLE,
  ENERG_PRODUCT_IDS,
  ENERG_PRODUCTS,
  isEnergProductId,
  type EnergProductId,
} from "@/lib/energ-plus/catalog";
import { getMyrEurRate, myrToEur } from "@/lib/energ-plus/currency";
import { getEnergStory } from "@/lib/energ-plus/story";
import { ENERG_SCENES, coverFocus } from "@/lib/energ-plus/scenes";
import { energMetadata } from "@/lib/energ-plus/metadata";
import { localizedUrl, ROOT_INDEXABLE_ORIGIN } from "@/lib/seo";

const L = "/images/energ-plus/lifestyle";

type Props = { params: Promise<{ locale: string; product: string }> };

export const dynamicParams = false;
export const revalidate = 86400;

export function generateStaticParams() {
  return ENERG_LOCALES.flatMap((locale) =>
    ENERG_PRODUCT_IDS.map((product) => ({ locale, product })),
  );
}

const OG_IMAGE: Record<EnergProductId, string> = {
  "power-socks-plus": "/images/energ-plus/og/socks-kitchen-v3.jpg",
  "power-pants": "/images/energ-plus/og/pants-yoga-v3.jpg",
  "power-shirt": "/images/energ-plus/og/shirt-run-v3.jpg",
};

const SIZE_KIND: Record<EnergProductId, "socks" | "pants" | "shirt"> = {
  "power-socks-plus": "socks",
  "power-pants": "pants",
  "power-shirt": "shirt",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, product } = await params;
  if (!isEnergProductId(product)) return {};
  const pc = getEnergCopy(locale).products[product];
  return energMetadata({
    locale,
    path: ENERG_PATHS.product(product),
    title: pc.meta.title,
    description: pc.meta.description,
    image: OG_IMAGE[product],
    imageAlt: pc.imageAlts[0],
  });
}

/** One enerG+ garment: gallery, prices, what is built in, how it feels, sizes, care and FAQ. */
export default async function EnergProductPage({ params }: Props) {
  const { locale, product: id } = await params;
  if (!isEnergProductId(id)) notFound();
  setRequestLocale(locale);
  const copy = getEnergCopy(locale);
  const pc = copy.products[id];
  const product = ENERG_PRODUCTS[id];
  const rate = await getMyrEurRate();
  const path = ENERG_PATHS.product(id);
  const url = localizedUrl(ROOT_INDEXABLE_ORIGIN, locale, path);
  const [lead, ...gallery] = product.images.gallery;
  const insideImage = product.images.inside;

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `enerG+ ${pc.name}`,
    description: pc.meta.description,
    url,
    brand: { "@type": "Brand", name: "enerG+ by ECentra" },
    sku: `energ-${id}`,
    manufacturer: { "@type": "Organization", name: "ECentra" },
    category: "Apparel",
    image: product.images.gallery.map(
      (src) => `${ROOT_INDEXABLE_ORIGIN}${src}`,
    ),
    color: product.variants.map((v) => copy.colours[v.colour]).join(", "),
    size: product.sizes.join(", "),
    material: product.composition
      .map((c) => `${c.percent}% ${c.part}`)
      .join(", "),
    // Retail price only, in euro at the current ECB rate (member prices never appear here).
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "EUR",
      lowPrice: myrToEur(Math.min(...product.variants.map((v) => v.retailMyr)), rate).toFixed(2),
      highPrice: myrToEur(Math.max(...product.variants.map((v) => v.retailMyr)), rate).toFixed(2),
      offerCount: product.variants.length,
      availability: "https://schema.org/PreOrder",
      url: `${localizedUrl(ROOT_INDEXABLE_ORIGIN, locale, ENERG_PATHS.order)}?product=${id}`,
      seller: { "@type": "Organization", name: "ECentra" },
    },
  };

  const others = ENERG_PRODUCT_IDS.filter((p) => p !== id);
  const orderBase = energHref(locale, ENERG_PATHS.order);
  // Straight to the form, with the product pre-selected.
  const orderHref = `${orderBase}?product=${id}#order-form`;
  const story = getEnergStory(locale);
  // Every photograph appears once per page; wide heroes and bands use landscape images only.
  const L_ = ENERG_LIFESTYLE;
  const SCENES = {
    "power-socks-plus": {
      hero: `${L}/hero-socks-v3.webp`, heroAlt: "", heroPosition: "object-[84%_center]",
      band: ENERG_SCENES.kitchenDance.src, bandAlt: copy.sceneAlts.kitchenDance, bandPosition: ENERG_SCENES.kitchenDance.position,
      moments: [L_.parkWalk, ENERG_SCENES.greenhouse.src, ENERG_SCENES.airport.src, ENERG_SCENES.sleep.src],
    },
    "power-pants": {
      hero: `${L}/hero-pants-v3.webp`, heroAlt: "", heroPosition: "object-[70%_center]",
      band: ENERG_SCENES.lakeStretch.src, bandAlt: copy.sceneAlts.lakeStretch, bandPosition: ENERG_SCENES.lakeStretch.position,
      moments: [L_.hero, ENERG_SCENES.forestFriends.src, ENERG_SCENES.airport.src, ENERG_SCENES.sleep.src],
    },
    "power-shirt": {
      hero: `${L}/hero-shirt-v3.webp`, heroAlt: "", heroPosition: "object-[36%_center]",
      band: ENERG_SCENES.riverBike.src, bandAlt: copy.sceneAlts.riverBike, bandPosition: ENERG_SCENES.riverBike.position,
      moments: [`${L}/socks-desk-v3.webp`, ENERG_SCENES.coastMorning.src, ENERG_SCENES.airport.src, ENERG_SCENES.sleep.src],
    },
  } as const;
  const scene = SCENES[id];
  const momentImages = scene.moments;
  const builtInImage = insideImage ?? product.images.pack;
  const thumbs = gallery
    .map((src, i) => ({ src, alt: pc.imageAlts[i + 1] ?? "" }))
    .filter((t) => t.src !== builtInImage);

  return (
    <EnergShell
      locale={locale}
      path={path}
      active="products"
      crumbs={[
        { name: "enerG+", path: ENERG_PATHS.hub },
        { name: pc.name, path },
      ]}
    >
      <JsonLd
        data={productLd}
        faq={pc.faq.map((f) => ({ question: f.q, answer: f.a }))}
      />

      {/* Image-led hero, full-bleed to the top. */}
      <EnergHero
        id="p-title"
        image={scene.hero}
        imageAlt={scene.heroAlt}
        imagePosition={scene.heroPosition}
        eyebrow="enerG+"
        titleLines={[pc.name]}
        lead={pc.tagline}
      >
        <Magnetic>
          <a href={orderHref} className={energBtnBright}>
            {copy.ui.orderThis} <Arrow />
          </a>
        </Magnetic>
        <a href="#p-details" className={energBtnGlass}>
          {copy.ui.explore}
        </a>
        <p className="basis-full text-[0.9rem] text-white/80">{copy.ui.noPayment}</p>
      </EnergHero>

      {/* Gallery and details */}
      <LivingSection tone="fresh" id="p-details" aria-labelledby="p-info" className="scroll-mt-20 pb-14 pt-12 sm:pb-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <div className="min-w-0 space-y-3">
              <div className="energ-zoom relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[var(--e-soft)] shadow-[0_40px_80px_-50px_rgba(23,38,31,0.5)]">
                <Image
                  src={lead}
                  alt={pc.imageAlts[0]}
                  fill
                  sizes="(max-width: 1023px) 92vw, 680px"
                  className={`object-cover ${coverFocus(lead)}`}
                />
              </div>
              <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
                {thumbs.map(({ src, alt: thumbAlt }) => {
                  const isProductShot = src.includes("/product/");
                  return (
                    <figure
                      key={src}
                      className={`energ-zoom lift relative w-[44%] shrink-0 snap-start overflow-hidden rounded-[20px] sm:w-auto ${
                        isProductShot
                          ? "aspect-square bg-white ring-1 ring-[var(--e-line)]"
                          : "aspect-[4/5] bg-[var(--e-soft)]"
                      }`}
                    >
                      <Image
                        src={src}
                        alt={thumbAlt}
                        fill
                        sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 340px"
                        className={
                          isProductShot ? "object-contain p-3" : `object-cover ${coverFocus(src)}`
                        }
                      />
                    </figure>
                  );
                })}
              </div>
            </div>

            <div className="lg:sticky lg:top-[150px] lg:self-start">
              <p className="energ-eyebrow">enerG+</p>
              <h2
                id="p-info"
                className="energ-display mt-3 text-[clamp(2.2rem,4.4vw,3.4rem)] text-[var(--e-ink)]"
              >
                {pc.name}
              </h2>
              <p className="mt-4 text-[1.2rem] leading-snug text-[var(--e-ink)]">
                {pc.tagline}
              </p>
              <div className="mt-5 rounded-[20px] bg-white/85 p-5 ring-1 ring-[var(--e-line)]">
                <p className="energ-eyebrow">{copy.ui.inShort}</p>
                <p className="mt-2 text-[1rem] leading-[1.7] text-[var(--e-ink)]">{pc.answer}</p>
              </div>
              <div className="energ-prose mt-5 text-[1.02rem] leading-[1.75] text-[var(--e-muted)]">
                {pc.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <ul
                className="mt-6 flex flex-wrap gap-2"
                aria-label={copy.ui.howItFeels}
              >
                {pc.feel.map((f) => (
                  <li
                    key={f}
                    className="rounded-full border border-white bg-[linear-gradient(135deg,#f3f6f4,#e6eee8)] px-3.5 py-1.5 text-[0.85rem] font-medium text-[var(--e-celadon-deep)] shadow-[0_6px_16px_-10px_rgba(23,38,31,0.5)]"
                  >
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <PriceList id={id} copy={copy} rate={rate} locale={locale} />
                <div className="mt-3">
                  <RateNote copy={copy} rate={rate} locale={locale} />
                </div>
              </div>

              <div className="mt-8">
                <EnergBuyBox
                  productId={id}
                  variants={product.variants.map((v) => ({
                    id: v.id,
                    label: copy.colours[v.colour],
                    swatch: COLOUR_SWATCH[v.colour],
                  }))}
                  sizes={product.sizes}
                  orderBase={orderBase}
                  labels={{
                    colour: copy.order.form.colour,
                    size: copy.order.form.size,
                    notSure: copy.ui.notSure,
                    notSureValue: copy.order.form.sizeUnsureValue,
                    order: copy.ui.orderThis,
                    noPayment: copy.ui.noPayment,
                    sizeGuide: copy.ui.sizeGuide,
                    sizeGuideHref: energHref(locale, ENERG_PATHS.sizes),
                  }}
                />
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[var(--e-line)] pt-6 text-[0.92rem]">
                <div>
                  <dt className="text-[var(--e-muted)]">{copy.ui.discs}</dt>
                  <dd className="mt-1 flex items-center gap-2 text-[var(--e-ink)]">
                    <DiscMark className="w-10" />
                    <CountUp value={product.discs} className="font-heading text-[1.4rem] font-bold" />
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-[var(--e-muted)]">
                    {copy.ui.composition}
                  </dt>
                  <dd className="mt-2 space-y-2.5 text-[var(--e-ink)]">
                    {product.composition.map((c) => (
                      <div key={c.part}>
                        <div className="flex justify-between gap-3">
                          <span>{c.part}</span>
                          <CountUp value={c.percent} suffix="%" className="font-semibold" />
                        </div>
                        <Reveal y={0} className="mt-1 h-1.5 overflow-hidden rounded-full bg-[var(--e-line)]">
                          <span
                            aria-hidden
                            className="block h-full rounded-full bg-[linear-gradient(90deg,#46624f,#9fb5a2)]"
                            style={{ width: `${c.percent}%` }}
                          />
                        </Reveal>
                      </div>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </LivingSection>

      <ParallaxBand image={scene.band} alt={scene.bandAlt} line={story.bands.product} imagePosition={scene.bandPosition} />

      {/* Made for */}
      <LivingSection
        tone="sky"
        aria-labelledby="p-moments"
        className="py-14 sm:py-20"
      >
        <Container>
          <h2
            id="p-moments"
            className="energ-display text-[clamp(2.2rem,4.6vw,3.8rem)] text-[var(--e-ink)]"
          >
            {copy.ui.madeFor}
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pc.moments.map((m, i) => {
              const src = momentImages[i % momentImages.length];
              return (
                <Reveal as="li" key={m.title} delay={i * 0.08}>
                  <div className="energ-zoom lift relative aspect-[4/5] overflow-hidden rounded-[24px] bg-[var(--e-soft)]">
                    <Image src={src} alt="" fill sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 300px" className={`object-cover ${coverFocus(src)}`} />
                  </div>
                  <h3 className="mt-5 font-heading text-[1.3rem] font-semibold leading-snug text-[var(--e-ink)]">{m.title}</h3>
                  <p className="mt-2 text-[1rem] leading-[1.65] text-[var(--e-graphite)]">{m.body}</p>
                </Reveal>
              );
            })}
          </ul>
          <div className="mt-10">
            <a href={orderHref} className={energBtnDark}>
              {copy.ui.orderThis} <Arrow />
            </a>
          </div>
        </Container>
      </LivingSection>

      {/* Built in */}
      <LivingSection
        tone="deep"
        wash="grain band-deep text-white"
        aria-labelledby="p-built"
        className="py-14 sm:py-20"
      >
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
            <div>
              <h2
                id="p-built"
                className="energ-display text-[clamp(2rem,4vw,3.2rem)] text-white"
              >
                {copy.ui.builtIn}
              </h2>
              {/* The graphene print and patches sit inside the garment, so show an inside-out view where we have one. */}
              <div
                className={`energ-zoom relative mt-8 overflow-hidden rounded-[28px] shadow-[0_40px_80px_-50px_rgba(23,38,31,0.55)] ${
                  insideImage ? "aspect-[4/5] bg-[var(--e-soft)]" : "aspect-square bg-white ring-1 ring-[var(--e-line)]"
                }`}
              >
                <Image
                  src={insideImage ?? product.images.pack}
                  alt={insideImage ? (pc.imageAlts[product.images.gallery.indexOf(insideImage)] ?? "") : pc.packAlt}
                  fill
                  sizes="(max-width: 1023px) 92vw, 480px"
                  className={insideImage ? "object-cover" : "object-contain p-6"}
                />
                <div className="absolute bottom-4 right-4 w-24 rounded-full bg-white/80 p-1.5 backdrop-blur-md sm:w-28">
                  <DiscMark className="w-full" />
                </div>
              </div>
            </div>
            <ul className="divide-y divide-white/15 border-y border-white/15 lg:self-center">
              {pc.features.map((f, i) => (
                <Reveal as="li" key={f.title} delay={i * 0.06} className="py-6">
                  <h3 className="font-heading text-[1.15rem] font-semibold text-white">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-[1rem] leading-[1.7] text-white/80">
                    {f.body}
                  </p>
                </Reveal>
              ))}
              <li className="py-6">
                <a
                  href={energHref(locale, ENERG_PATHS.technology)}
                  className={`inline-flex items-center gap-2 font-semibold text-[#c9dccb] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
                >
                  {copy.hub.techCta} <Arrow />
                </a>
                <div className="mt-6">
                  <a href={orderHref} className={energBtnBright}>
                    {copy.ui.orderThis} <Arrow />
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </Container>
      </LivingSection>

      {/* Wearing, sizes, care */}
      <section aria-labelledby="p-wear" className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20 [&>*]:min-w-0">
            <div>
              <h2
                id="p-wear"
                className="energ-display text-[clamp(2rem,4vw,3.2rem)] text-[var(--e-ink)]"
              >
                {copy.ui.wearing}
              </h2>
              <ul className="mt-6 space-y-3">
                {pc.wear.map((w) => (
                  <li
                    key={w}
                    className="flex gap-3 text-[1rem] leading-[1.7] text-[var(--e-muted)]"
                  >
                    <span
                      aria-hidden
                      className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--e-celadon-deep)]"
                    />
                    {w}
                  </li>
                ))}
              </ul>
              <h3 className="mt-10 font-heading text-[1.2rem] font-semibold text-[var(--e-ink)]">
                {copy.ui.care}
              </h3>
              <ul className="mt-4 space-y-2">
                {copy.careList.map((c) => (
                  <li
                    key={c}
                    className="flex gap-3 text-[0.96rem] leading-[1.65] text-[var(--e-muted)]"
                  >
                    <span
                      aria-hidden
                      className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--e-line)]"
                    />
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[0.9rem] text-[var(--e-muted)]">
                {copy.hygiene}
              </p>
            </div>
            <div>
              <h2 className="energ-display text-[clamp(2rem,4vw,3.2rem)] text-[var(--e-ink)]">
                {copy.ui.sizeGuide}
              </h2>
              <div className="mt-6">
                <SizeTable kind={SIZE_KIND[id]} copy={copy} />
              </div>
              {/* Fit advice beside the table: worn pieces can't be returned, so the size has to be right first time. */}
              <div className="mt-4 space-y-2 text-[0.95rem] leading-[1.65] text-[var(--e-muted)]">
                {SIZE_KIND[id] === "shirt" ? <p className="font-medium text-[var(--e-ink)]">{copy.sizes.shirtHow}</p> : null}
                <p>{copy.sizes.between}</p>
                <p>{copy.sizes.lead}</p>
              </div>
              <a
                href={energHref(locale, ENERG_PATHS.sizes)}
                className={`mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-[var(--e-celadon-deep)] underline-offset-4 hover:underline ${energFocus}`}
              >
                {copy.ui.sizeGuide} <Arrow />
              </a>
            </div>
          </div>
        </Container>
      </section>

      <PartnerBand copy={copy} locale={locale} id="p-partner" />

      {/* FAQ */}
      <LivingSection
        tone="fresh"
        aria-labelledby="p-faq"
        className="py-14 sm:py-20"
      >
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2
            id="p-faq"
            className="energ-display text-[clamp(2rem,4vw,3.2rem)] text-[var(--e-ink)]"
          >
            {copy.ui.questions}
          </h2>
          <FaqList items={pc.faq} />
        </Container>
      </LivingSection>

      {/* Related */}
      <LivingSection
        tone="sky"
        wash="band-mint"
        aria-labelledby="p-related"
        className="py-14 sm:py-20"
      >
        <Container>
          <h2
            id="p-related"
            className="energ-display text-[clamp(2rem,4vw,3.2rem)] text-[var(--e-ink)]"
          >
            {copy.ui.related}
          </h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:max-w-[880px]">
            {others.map((o) => (
              <ProductCard
                key={o}
                id={o}
                locale={locale}
                copy={copy}
                rate={rate}
              />
            ))}
          </div>
        </Container>
      </LivingSection>
    </EnergShell>
  );
}
