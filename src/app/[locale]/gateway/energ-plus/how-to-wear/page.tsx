import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Container, FeatureGrid, Spark } from "@/components/energ-plus/energ-parts";
import { EnergHero, LivingSection } from "@/components/energ-plus/energ-hero";
import { ParallaxImage, ScrollLine } from "@/components/motion/living";
import { Reveal } from "@/components/motion/reveal";
import { EnergShell } from "@/components/energ-plus/energ-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { ENERG_PATHS, getEnergCopy } from "@/lib/energ-plus";
import { ENERG_LIFESTYLE } from "@/lib/energ-plus/catalog";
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

      {/* Care: photo and guidance side by side. */}
      <section aria-labelledby="care-h" className="py-14 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <Reveal className="lg:order-2">
            <h2 id="care-h" className="energ-display text-[clamp(2.2rem,4.6vw,3.8rem)] text-[var(--e-ink)]">
              {h.careTitle}
            </h2>
            <p className="mt-4 max-w-[46ch] text-[1.06rem] leading-[1.7] text-[var(--e-muted)]">{h.careLead}</p>
            <ul className="mt-8 divide-y divide-[var(--e-line)] border-y border-[var(--e-line)]">
              {copy.careList.map((c) => (
                <li key={c} className="flex gap-4 py-4 text-[1rem] leading-[1.6] text-[var(--e-graphite)]">
                  <span aria-hidden className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-[var(--e-celadon-deep)]" />
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-[20px] bg-[#eef3ef] p-6">
              <h3 className="font-heading text-[1.1rem] font-semibold text-[var(--e-ink)]">{h.patchTip.title}</h3>
              <p className="mt-2 text-[0.98rem] leading-[1.65] text-[var(--e-graphite)]">{h.patchTip.body}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:order-1">
            <ParallaxImage
              src={ENERG_LIFESTYLE.travel}
              alt={h.travelAlt}
              sizes="(max-width: 1023px) 130vw, 760px"
              distance={70}
              className="relative aspect-[4/3] rounded-[28px] shadow-[0_40px_80px_-50px_rgba(23,38,31,0.55)]"
            />
          </Reveal>
        </Container>
      </section>
    </EnergShell>
  );
}
