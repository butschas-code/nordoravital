import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Container, FeatureGrid, Spark } from "@/components/energ-plus/energ-parts";
import { EnergHero, LivingSection, ParallaxBand } from "@/components/energ-plus/energ-hero";
import { FabricStory } from "@/components/energ-plus/energ-story";
import { Aurora } from "@/components/motion/ambient";
import { ParallaxImage, ScrollLine } from "@/components/motion/living";
import { Reveal } from "@/components/motion/reveal";
import { getEnergStory } from "@/lib/energ-plus/story";
import { EnergShell } from "@/components/energ-plus/energ-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { ENERG_PATHS, getEnergCopy } from "@/lib/energ-plus";
import { ENERG_LIFESTYLE } from "@/lib/energ-plus/catalog";
import { ENERG_SCENES } from "@/lib/energ-plus/scenes";
import { energMetadata } from "@/lib/energ-plus/metadata";
import { localizedUrl, ROOT_INDEXABLE_ORIGIN } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };
const PATH = ENERG_PATHS.howToWear;
const L = "/images/energ-plus/lifestyle";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const h = getEnergCopy(locale).howToWear;
  return energMetadata({
    locale,
    path: PATH,
    title: h.meta.title,
    description: h.meta.description,
    image: "/images/energ-plus/og/hero-how-to-wear-v3.jpg",
    imageAlt: h.winterAlt,
  });
}

/** Routines, the first week, layering, care and when not to wear enerG+. */
export default async function EnergHowToWearPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getEnergCopy(locale);
  const h = copy.howToWear;
  const story = getEnergStory(locale);

  const howTo = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: h.meta.title,
    description: h.meta.description,
    url: localizedUrl(ROOT_INDEXABLE_ORIGIN, locale, PATH),
    inLanguage: locale,
    image: `${ROOT_INDEXABLE_ORIGIN}${ENERG_LIFESTYLE.winter}`,
    dateModified: "2026-12-11",
    author: { "@type": "Organization", name: "Nordora Vital SIA" },
    publisher: { "@type": "Organization", name: "Nordora Vital SIA", url: ROOT_INDEXABLE_ORIGIN },
    about: { "@type": "Product", name: "enerG+ by ECentra" },
  };

  return (
    <EnergShell
      locale={locale}
      path={PATH}
      active="howToWear"
      crumbs={[
        { name: "enerG+", path: ENERG_PATHS.hub },
        { name: copy.nav.howToWear, path: PATH },
      ]}
    >
      <JsonLd data={howTo} />
      <EnergHero
        id="htw-h"
        image={`${L}/hero-how-to-wear-v3.webp`}
        imageAlt=""
        imagePosition="object-[62%_center]"
        eyebrow={h.eyebrow}
        titleLines={[h.title]}
        lead={h.lead}
      />

      {/* Routines as a sticky scroll story. */}
      <LivingSection tone="sunrise" aria-labelledby="routines-h" className="pb-10 pt-14 sm:pt-20">
        <Container>
          <Reveal>
            <h2 id="routines-h" className="energ-display text-[clamp(2.2rem,4.8vw,4rem)] text-[var(--e-ink)]">
              {h.routinesTitle}
            </h2>
          </Reveal>
          <FabricStory
            points={h.routines.map((r) => ({ title: r.title, body: r.body, kicker: r.product }))}
            images={[
              { src: `${L}/socks-desk-v3.webp`, alt: "" },
              { src: `${L}/socks-travel-v3.webp`, alt: "" },
              { src: `${L}/shirt-run-v3.webp`, alt: "" },
              { src: ENERG_SCENES.sleep.src, alt: "" },
            ]}
          />
        </Container>
      </LivingSection>

      <ParallaxBand image={ENERG_SCENES.coastMorning.src} alt={copy.sceneAlts.coastMorning} line={story.bands.howToWear} imagePosition={ENERG_SCENES.coastMorning.position} />

      {/* First week as a timeline whose spine draws itself with the scroll. */}
      <LivingSection tone="sky" wash="band-mint" aria-labelledby="week-h" className="py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <Reveal>
            <h2 id="week-h" className="energ-display text-[clamp(2.2rem,4.6vw,3.8rem)] text-[var(--e-ink)] lg:sticky lg:top-28">
              {h.firstWeekTitle}
            </h2>
          </Reveal>
          <div className="relative">
            <ScrollLine className="absolute bottom-6 left-[21px] top-6 w-[3px]" />
            <ol className="relative space-y-8">
              {h.firstWeek.map((step, i) => (
                <Reveal as="li" key={step} delay={i * 0.06} className="flex gap-5">
                  <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-[var(--e-celadon-deep)] shadow-[0_10px_24px_-12px_rgba(23,38,31,0.55)] ring-1 ring-white">
                    <Spark />
                  </span>
                  <p className="rounded-[20px] bg-white/90 p-5 text-[1.04rem] leading-[1.7] text-[var(--e-graphite)]">{step}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </LivingSection>

      <LivingSection tone="fresh" aria-labelledby="layer-h" className="py-14 sm:py-20">
        <Container>
          <Reveal>
            <h2 id="layer-h" className="energ-display text-[clamp(2.2rem,4.6vw,3.8rem)] text-[var(--e-ink)]">
              {h.layeringTitle}
            </h2>
          </Reveal>
          <div className="mt-10">
            <FeatureGrid items={h.layering} columns={h.layering.length >= 4 ? 4 : 3} />
          </div>
        </Container>
      </LivingSection>

      <section aria-labelledby="care-h" className="py-14 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <h2 id="care-h" className="energ-display text-[clamp(2.2rem,4.6vw,3.8rem)] text-[var(--e-ink)]">
              {h.careTitle}
            </h2>
            <p className="mt-4 text-[1.04rem] leading-[1.7] text-[var(--e-muted)]">{h.careLead}</p>
            <ul className="mt-6 space-y-2">
              {copy.careList.map((c) => (
                <li key={c} className="flex gap-3 text-[0.98rem] leading-[1.65] text-[var(--e-muted)]">
                  <span aria-hidden className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--e-celadon-deep)]" />
                  {c}
                </li>
              ))}
            </ul>
            <ParallaxImage
              src={ENERG_LIFESTYLE.travel}
              alt={h.travelAlt}
              sizes="(max-width: 1023px) 92vw, 560px"
              distance={70}
              className="relative mt-10 aspect-[3/2] rounded-[28px]"
            />
          </Reveal>
          <Reveal delay={0.12} className="lg:self-start">
            <div className="band-mint relative isolate overflow-hidden rounded-[28px] p-8 sm:p-10">
              <Aurora tone="sky" />
              <h2 className="font-heading text-[1.6rem] font-bold text-[var(--e-ink)]">{h.whenNotTitle}</h2>
              <ul className="mt-5 space-y-3">
                {h.whenNot.map((w) => (
                  <li key={w} className="flex gap-3 text-[0.98rem] leading-[1.65] text-[var(--e-graphite)]">
                    <span aria-hidden className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--e-ink)]" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>
    </EnergShell>
  );
}
