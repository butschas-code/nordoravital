import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import {
  Arrow,
  Container,
  FaqList,
  FeatureGrid,
  PartnerBand,
  ProductCard,
  RateNote,
  SectionHead,
  energBtnBright,
  energBtnDark,
  energBtnGlass,
} from "@/components/energ-plus/energ-parts";
import { EnergHero, LivingSection, ParallaxBand } from "@/components/energ-plus/energ-hero";
import { Aurora } from "@/components/motion/ambient";
import { Magnetic, ParallaxImage } from "@/components/motion/living";
import { EnergShell } from "@/components/energ-plus/energ-shell";
import { DiscMark, FabricStory } from "@/components/energ-plus/energ-story";
import { LineReveal, Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { ENERG_PATHS, energHref, getEnergCopy } from "@/lib/energ-plus";
import { ENERG_LIFESTYLE, ENERG_PRODUCT_IDS, ENERG_PRODUCTS } from "@/lib/energ-plus/catalog";
import { getMyrEurRate } from "@/lib/energ-plus/currency";
import { getEnergStory } from "@/lib/energ-plus/story";
import { ENERG_SCENES } from "@/lib/energ-plus/scenes";
import { energMetadata } from "@/lib/energ-plus/metadata";
import { localizedUrl, ROOT_INDEXABLE_ORIGIN } from "@/lib/seo";

const L = "/images/energ-plus/lifestyle";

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
  const story = getEnergStory(locale);
  const order = energHref(locale, ENERG_PATHS.order);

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
        eyebrow={hub.launch.badge}
        image={ENERG_LIFESTYLE.hero}
        imageAlt={hub.heroAlt}
        imagePosition="object-[34%_center]"
        titleLines={[hub.title]}
        titleClassName="max-w-[17ch] font-heading text-[clamp(2.7rem,6.6vw,6.2rem)] font-bold leading-[0.97] tracking-[-0.04em] [text-wrap:balance]"
        lead={story.hero.lead}
      >
        <Magnetic>
          <a href={`${order}#order-form`} className={energBtnBright}>
            {copy.ui.orderCta} <Arrow />
          </a>
        </Magnetic>
        <a href="#range" className={energBtnGlass}>
          {story.hero.secondaryCta}
        </a>
        <p className="basis-full text-[0.92rem] text-white/80">{story.hero.note}</p>
      </EnergHero>

      {/* Manifesto: a strong lifestyle photograph beside a short, warm headline. */}
      <LivingSection tone="sunrise" aria-labelledby="energ-manifesto" className="py-12 sm:py-16">
        <Container className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr] md:gap-14">
          <Reveal>
            <ParallaxImage
              src={ENERG_SCENES.coastMorning.src}
              alt={copy.sceneAlts.coastMorning}
              sizes="(max-width: 767px) 135vw, 960px"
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

      {/* Launch: just arrived in Europe and the US. */}
      <section aria-labelledby="energ-launch" className="grain band-deep relative isolate overflow-hidden py-16 text-white sm:py-24">
        <Aurora tone="deep" />
        <Container>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 px-3.5 py-1.5 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-white">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#c9dccb]" />
              {hub.launch.badge}
            </p>
            <h2 id="energ-launch" className="energ-display mt-5 max-w-[22ch] text-[clamp(2.1rem,4.6vw,3.8rem)]">
              {hub.launch.title}
            </h2>
            <p className="mt-5 max-w-[62ch] text-[1.1rem] leading-[1.75] text-white/80">{hub.launch.lead}</p>
          </Reveal>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {hub.launch.points.map((pt, i) => (
              <Reveal as="li" key={pt.title} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-[22px] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm">
                  <h3 className="font-heading text-[1.2rem] font-semibold">{pt.title}</h3>
                  <p className="mt-2 text-[0.98rem] leading-[1.65] text-white/75">{pt.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Magnetic className="mt-10">
            <a href={`${order}#order-form`} className={energBtnBright}>
              {hub.launch.cta} <Arrow />
            </a>
          </Magnetic>
        </Container>
      </section>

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
                { src: `${L}/pants-arrival-v3.webp`, alt: "" },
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

      {/* How ordering works: said before the click, not after it. */}
      <LivingSection tone="sunrise" aria-labelledby="energ-how-order" className="py-14 sm:py-20">
        <Container>
          <SectionHead id="energ-how-order" title={hub.orderTitle} lead={hub.orderBody} />
          <div className="mt-10">
            <FeatureGrid items={copy.order.steps} columns={copy.order.steps.length >= 4 ? 4 : 3} />
          </div>
          <div className="mt-10">
            <a href={`${order}#order-form`} className={energBtnDark}>
              {copy.ui.orderCta} <Arrow />
            </a>
            <p className="mt-3 max-w-[60ch] text-[0.92rem] text-[var(--e-muted)]">{copy.ui.noPayment}</p>
          </div>
        </Container>
      </LivingSection>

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
                sizes="(max-width: 1023px) 130vw, 760px"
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

      {/* Closing call to action over a living photograph. */}
      <section aria-labelledby="energ-order" className="relative isolate overflow-hidden text-white">
        <ParallaxImage
          src={ENERG_SCENES.lakeStretch.src}
          alt=""
          sizes="(max-width: 1023px) 300vw, 100vw"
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
              <a href={`${order}#order-form`} className={energBtnBright}>
                {copy.ui.orderCta} <Arrow />
              </a>
            </Magnetic>
          </Reveal>
        </div>
      </section>

      <PartnerBand copy={copy} locale={locale} />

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
