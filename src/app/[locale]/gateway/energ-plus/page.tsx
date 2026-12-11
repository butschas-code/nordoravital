import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import {
  Arrow,
  Container,
  FaqList,
  FeatureGrid,
  ProductCard,
  RateNote,
  SectionHead,
  energBtnBright,
  energBtnDark,
  energBtnGlass,
  energBtnLight,
  energFocus,
} from "@/components/energ-plus/energ-parts";
import { EnergHero, LivingSection, ParallaxBand } from "@/components/energ-plus/energ-hero";
import { Aurora } from "@/components/motion/ambient";
import { Magnetic, ParallaxImage } from "@/components/motion/living";
import { EnergShell } from "@/components/energ-plus/energ-shell";
import { DiscMark, FabricStory } from "@/components/energ-plus/energ-story";
import { LineReveal, Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { ENERG_PATHS, energHref, getEnergCopy, getJournal } from "@/lib/energ-plus";
import { ENERG_LIFESTYLE, ENERG_PRODUCT_IDS, ENERG_PRODUCTS } from "@/lib/energ-plus/catalog";
import { getMyrEurRate } from "@/lib/energ-plus/currency";
import { getEnergStory } from "@/lib/energ-plus/story";
import { ENERG_SCENES } from "@/lib/energ-plus/scenes";
import { energMetadata } from "@/lib/energ-plus/metadata";
import { localizedUrl, ROOT_INDEXABLE_ORIGIN } from "@/lib/seo";

const L = "/images/energ-plus/lifestyle";
/** One photograph per moment of the day, in the order of `hub.day`. */
const DAY_IMAGES = [
  { src: `${L}/band-kitchen-dance-v3.webp`, pos: "object-[50%_center]" },
  { src: `${L}/socks-desk-v3.webp`, pos: "object-center" },
  { src: `${L}/band-travel-v3.webp`, pos: "object-[88%_center]" },
  { src: `${L}/park-walk-v3.webp`, pos: "object-[45%_center]" },
  { src: `${L}/winter-window-v3.webp`, pos: "object-[60%_center]" },
];

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = getEnergCopy(locale);
  return energMetadata({
    locale,
    path: ENERG_PATHS.hub,
    title: copy.hub.meta.title,
    description: copy.hub.meta.description,
    image: "/images/energ-plus/og/hub-hero-v3.jpg",
    imageAlt: copy.hub.heroAlt,
  });
}

/** enerG+ hub: emotional hero, manifesto, fabric story, the range, a day in enerG+, technology, trust and the order route. */
export default async function EnergHubPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getEnergCopy(locale);
  const hub = copy.hub;
  const rate = await getMyrEurRate();
  const articles = getJournal(locale).slice(0, 3);
  const story = getEnergStory(locale);

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: hub.rangeTitle,
    itemListElement: ENERG_PRODUCT_IDS.map((id, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: localizedUrl(ROOT_INDEXABLE_ORIGIN, locale, ENERG_PATHS.product(id)),
      name: `enerG+ ${copy.products[id].name}`,
    })),
  };

  return (
    <EnergShell locale={locale} path={ENERG_PATHS.hub} active="hub" crumbs={[{ name: "enerG+", path: ENERG_PATHS.hub }]}>
      <JsonLd data={itemList} faq={hub.faq.map((f) => ({ question: f.q, answer: f.a }))} />

      {/* Hero: full-bleed to the very top, under the transparent header. */}
      <EnergHero
        id="energ-hero"
        size="full"
        image={ENERG_LIFESTYLE.hero}
        imageAlt={hub.heroAlt}
        imagePosition="object-[34%_center]"
        titleLines={story.hero.titleLines}
        titleClassName="max-w-[16ch] font-heading text-[clamp(2.9rem,7.6vw,7rem)] font-bold leading-[0.95] tracking-[-0.04em]"
        lead={story.hero.lead}
      >
        <Magnetic>
          <a href="#range" className={energBtnBright}>
            {story.hero.primaryCta} <Arrow />
          </a>
        </Magnetic>
      </EnergHero>

      {/* Manifesto: a strong lifestyle photograph beside a short, warm headline. */}
      <LivingSection tone="sunrise" aria-labelledby="energ-manifesto" className="py-12 sm:py-16">
        <Container className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr] md:gap-14">
          <Reveal>
            <ParallaxImage
              src={ENERG_SCENES.coastMorning.src}
              alt={copy.sceneAlts.coastMorning}
              sizes="(max-width: 767px) 92vw, 680px"
              distance={90}
              className="energ-zoom relative aspect-[5/4] rounded-[32px] shadow-[0_40px_80px_-50px_rgba(23,38,31,0.55)]"
            />
          </Reveal>
          <div>
            <LineReveal
              as="h2"
              id="energ-manifesto"
              onView
              lines={story.manifesto.lines}
              className="font-heading text-[clamp(2.6rem,5.6vw,5rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[var(--e-ink)]"
            />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-[46ch] text-[1.16rem] leading-[1.75] text-[var(--e-graphite)]">{story.manifesto.body}</p>
              <Magnetic className="mt-8">
                <a href="#range" className={energBtnDark}>
                  {story.hero.primaryCta} <Arrow />
                </a>
              </Magnetic>
            </Reveal>
          </div>
        </Container>
      </LivingSection>

      {/* Fabric story: sticky image, points scroll past it. */}
      <LivingSection tone="sky" aria-labelledby="energ-active" className="pb-14 pt-14 sm:pb-20">
        <Container>
          <Reveal className="grid gap-5 md:grid-cols-2 md:items-end md:gap-14">
            <h2 id="energ-active" className="energ-display text-[clamp(2.2rem,4.6vw,3.8rem)] text-[var(--e-ink)]">
              {story.fabric.title}
            </h2>
            <p className="max-w-[48ch] text-[1.14rem] leading-[1.7] text-[var(--e-graphite)] md:pb-2">{story.fabric.lead}</p>
          </Reveal>
          <div className="mt-10 sm:mt-14">
            <FabricStory
              points={hub.activePoints.map((p) => ({
                title: p.title,
                body: p.body,
                cta: p.cta && p.product
                  ? {
                      label: p.cta,
                      href: energHref(locale, p.product === "technology" ? ENERG_PATHS.technology : ENERG_PATHS.product(p.product)),
                    }
                  : undefined,
              }))}
              overlay={5}
              images={[
                { src: ENERG_SCENES.greenhouse.src, alt: copy.sceneAlts.greenhouse },
                { src: `${L}/shirt-cycling-v3.webp`, alt: copy.products["power-shirt"].imageAlts[3] ?? "" },
                { src: `${L}/pants-nordic-walk-v3.webp`, alt: copy.products["power-pants"].imageAlts[2] ?? "" },
                { src: ENERG_SCENES.sleep.src, alt: copy.sceneAlts.sleep },
                { src: `${L}/shirt-gym-v3.webp`, alt: copy.products["power-shirt"].imageAlts[2] ?? "" },
                { src: ENERG_PRODUCTS["power-shirt"].images.inside ?? ENERG_LIFESTYLE.macro, alt: copy.products["power-shirt"].imageAlts[4] ?? "" },
              ]}
            />
          </div>
        </Container>
      </LivingSection>

      <ParallaxBand image={ENERG_SCENES.riverBike.src} alt={copy.sceneAlts.riverBike} line={story.bands.hubAfter} imagePosition={ENERG_SCENES.riverBike.position} align="right" />

      {/* Range */}
      <LivingSection id="range" tone="fresh" wash="band-mint" aria-labelledby="energ-range" className="scroll-mt-20 py-14 sm:py-20">
        <Container>
          <SectionHead id="energ-range" title={hub.rangeTitle} lead={hub.rangeLead} />
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {ENERG_PRODUCT_IDS.map((id, i) => (
              <Reveal key={id} delay={i * 0.1}>
                <ProductCard id={id} locale={locale} copy={copy} rate={rate} />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 max-w-[70ch]">
            <RateNote copy={copy} rate={rate} locale={locale} />
          </div>
        </Container>
      </LivingSection>

      {/* A day in enerG+: horizontal rail of moments. */}
      <section aria-labelledby="energ-day" className="overflow-hidden py-14 sm:py-20">
        <Container>
          <Reveal>
            <h2 id="energ-day" className="energ-display max-w-[18ch] text-[clamp(2.2rem,4.8vw,4rem)] text-[var(--e-ink)]">
              {story.day.title}
            </h2>
            <p className="mt-5 max-w-[52ch] text-[1.12rem] leading-[1.7] text-[var(--e-muted)]">{story.day.lead}</p>
          </Reveal>
        </Container>
        <ol className="energ-rail mt-12 flex gap-4 overflow-x-auto px-4 pb-4 sm:px-6 lg:px-[max(2rem,calc((100vw-1320px)/2+2rem))]">
          {hub.day.map((d, i) => (
            <Reveal as="li" key={d.time} delay={i * 0.08} className="w-[78vw] shrink-0 sm:w-[340px]">
              <div className="energ-zoom lift relative aspect-[4/5] overflow-hidden rounded-[24px] bg-[var(--e-soft)]">
                <Image src={DAY_IMAGES[i % DAY_IMAGES.length].src} alt="" fill sizes="(max-width: 639px) 78vw, 340px" className={`object-cover ${DAY_IMAGES[i % DAY_IMAGES.length].pos}`} />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-heading text-[0.85rem] font-semibold tabular-nums text-[var(--e-ink)] backdrop-blur">
                  {d.time}
                </span>
              </div>
              <h3 className="mt-5 font-heading text-[1.3rem] font-semibold text-[var(--e-ink)]">{d.title}</h3>
              <p className="mt-2 text-[1rem] leading-[1.65] text-[var(--e-muted)]">{d.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <ParallaxBand image={ENERG_SCENES.forestFriends.src} alt={copy.sceneAlts.forestFriends} line={story.bands.hub} imagePosition={ENERG_SCENES.forestFriends.position} />

      {/* Technology teaser on a slowly drifting deep band. */}
      <section aria-labelledby="energ-tech" className="grain band-deep relative isolate overflow-hidden py-24 text-white sm:py-32">
        <Aurora tone="deep" />
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative">
              <ParallaxImage
                src={`${L}/pants-inside-v3.webp`}
                alt={copy.products["power-pants"].imageAlts[3] ?? copy.technology.macroAlt}
                sizes="(max-width: 1023px) 92vw, 600px"
                distance={90}
                className="relative aspect-[3/2] rounded-[28px]"
              />
              <div className="absolute -bottom-8 -right-2 w-32 rounded-full bg-white/80 p-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)] backdrop-blur-md sm:-right-6 sm:w-40">
                <DiscMark className="w-full" />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <h2 id="energ-tech" className="energ-display text-[clamp(2.1rem,4.4vw,3.6rem)]">
                {hub.techTitle}
              </h2>
              <p className="mt-5 text-[1.1rem] leading-[1.75] text-white/80">{hub.techBody}</p>
              <Magnetic className="mt-8">
                <a href={energHref(locale, ENERG_PATHS.technology)} className={energBtnBright}>
                  {hub.techCta} <Arrow />
                </a>
              </Magnetic>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Trust */}
      <LivingSection tone="sky" aria-labelledby="energ-trust" className="py-14 sm:py-20">
        <Container>
          <SectionHead id="energ-trust" title={hub.trustTitle} />
          <div className="mt-12">
            <FeatureGrid items={hub.trust} columns={3} />
          </div>
        </Container>
      </LivingSection>

      {/* Closing call to action over a living photograph. */}
      <section aria-labelledby="energ-order" className="relative isolate overflow-hidden text-white">
        <ParallaxImage
          src={ENERG_SCENES.lakeStretch.src}
          alt=""
          sizes="100vw"
          className="absolute inset-0 -z-20"
        />
        <div aria-hidden className="hero-scrim absolute inset-0 -z-10" />
        <div aria-hidden className="hero-light absolute inset-0 -z-10" />
        <div className="mx-auto flex min-h-[64svh] max-w-[1320px] flex-col justify-end gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <div className="max-w-[44rem]">
            <LineReveal
              as="h2"
              id="energ-order"
              onView
              lines={[story.closing.title]}
              className="font-heading text-[clamp(2.6rem,6vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.04em]"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 text-[1.15rem] leading-[1.7] text-white/88">{story.closing.body}</p>
              <p className="mt-4 text-[0.95rem] text-white/75">{story.closing.reassurance}</p>
            </Reveal>
          </div>
          <Reveal delay={0.25} className="flex flex-wrap gap-3">
            <Magnetic>
              <a href={energHref(locale, ENERG_PATHS.order)} className={energBtnBright}>
                {copy.ui.orderCta} <Arrow />
              </a>
            </Magnetic>
            <a href={energHref(locale, ENERG_PATHS.membership)} className={energBtnGlass}>
              {copy.ui.memberCta}
            </a>
          </Reveal>
        </div>
      </section>

      {/* Journal */}
      <section aria-labelledby="energ-journal" className="py-14 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead id="energ-journal" title={hub.journalTitle} lead={hub.journalLead} />
            <a href={energHref(locale, ENERG_PATHS.journal)} className={`${energBtnLight}`}>
              {copy.ui.explore} <Arrow />
            </a>
          </div>
          <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {articles.map((a, i) => (
              <Reveal as="li" key={a.slug} delay={i * 0.1}>
                <a href={energHref(locale, ENERG_PATHS.article(a.slug))} className={`group block ${energFocus}`}>
                  <div className="energ-zoom lift relative aspect-[3/2] overflow-hidden rounded-[20px] bg-[var(--e-soft)]">
                    <Image src={a.meta.image} alt={a.imageAlt} fill sizes="(max-width: 767px) 92vw, 400px" className="object-cover" />
                  </div>
                  <h3 className="mt-5 font-heading text-[1.2rem] font-semibold leading-snug text-[var(--e-ink)] group-hover:underline group-hover:decoration-[var(--e-celadon)] group-hover:underline-offset-4">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--e-muted)]">{a.description}</p>
                </a>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* FAQ */}
      <LivingSection tone="fresh" aria-labelledby="energ-faq" className="py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionHead id="energ-faq" title={hub.faqTitle} />
          <FaqList items={hub.faq} />
        </Container>
      </LivingSection>
    </EnergShell>
  );
}

export const revalidate = 86400;
