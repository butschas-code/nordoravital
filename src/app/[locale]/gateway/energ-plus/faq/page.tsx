import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Fragment } from "react";
import { Container, FaqList } from "@/components/energ-plus/energ-parts";
import { EnergHero, LivingSection, ParallaxBand } from "@/components/energ-plus/energ-hero";
import { Reveal } from "@/components/motion/reveal";
import { ENERG_LIFESTYLE } from "@/lib/energ-plus/catalog";
import { getEnergStory } from "@/lib/energ-plus/story";
import { EnergShell } from "@/components/energ-plus/energ-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { ENERG_PATHS, getEnergCopy } from "@/lib/energ-plus";
import { ENERG_SCENES } from "@/lib/energ-plus/scenes";
import { energMetadata } from "@/lib/energ-plus/metadata";

type Props = { params: Promise<{ locale: string }> };
const PATH = ENERG_PATHS.faq;
const TONES = ["fresh", "sky", "sunrise"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = getEnergCopy(locale);
  return energMetadata({
    locale,
    path: PATH,
    title: copy.faq.meta.title,
    description: copy.faq.meta.description,
    image: "/images/energ-plus/og/evening-sofa-v3.jpg",
    imageAlt: copy.hub.heroAlt,
  });
}

/** All enerG+ questions, grouped, with FAQPage schema. */
export default async function EnergFaqPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getEnergCopy(locale);
  const f = copy.faq;
  const story = getEnergStory(locale);
  const all = f.groups.flatMap((g) => g.items);
  return (
    <EnergShell
      locale={locale}
      path={PATH}
      active="faq"
      crumbs={[
        { name: "enerG+", path: ENERG_PATHS.hub },
        { name: copy.nav.faq, path: PATH },
      ]}
    >
      <JsonLd faq={all.map((q) => ({ question: q.q, answer: q.a }))} />
      <EnergHero
        id="faq-h"
        image={ENERG_LIFESTYLE.evening}
        imageAlt=""
        eyebrow={f.eyebrow}
        titleLines={[f.title]}
        lead={f.lead}
      />
      {f.groups.map((g, i) => (
        <Fragment key={g.title}>
          {i === 2 ? <ParallaxBand image={ENERG_SCENES.riverBike.src} alt={copy.sceneAlts.riverBike} line={story.bands.faq} imagePosition={ENERG_SCENES.riverBike.position} /> : null}
          <LivingSection
            tone={TONES[i % TONES.length]}
            wash={i % 2 ? "band-mint" : "band-wash"}
            aria-labelledby={`faq-${i}`}
            className="py-12 sm:py-16"
          >
            <Container className="grid gap-8 lg:grid-cols-[1fr_1.8fr] lg:gap-20">
              <Reveal>
                <h2 id={`faq-${i}`} className="energ-display text-[clamp(1.8rem,3.4vw,2.8rem)] text-[var(--e-ink)] lg:sticky lg:top-28">
                  {g.title}
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <FaqList items={g.items} />
              </Reveal>
            </Container>
          </LivingSection>
        </Fragment>
      ))}
    </EnergShell>
  );
}
