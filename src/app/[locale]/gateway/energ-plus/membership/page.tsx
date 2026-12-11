import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Arrow, Container, FeatureGrid, Spark, energBtnBright } from "@/components/energ-plus/energ-parts";
import { EnergHero, LivingSection, ParallaxBand } from "@/components/energ-plus/energ-hero";
import { Magnetic } from "@/components/motion/living";
import { Reveal } from "@/components/motion/reveal";
import { getEnergStory } from "@/lib/energ-plus/story";
import { EnergMemberForm } from "@/components/energ-plus/energ-member-form";
import { EnergShell } from "@/components/energ-plus/energ-shell";
import { ENERG_PATHS, getEnergCopy } from "@/lib/energ-plus";
import { ENERG_SCENES } from "@/lib/energ-plus/scenes";
import { energMetadata } from "@/lib/energ-plus/metadata";
import { proSiteHref } from "@/lib/root-site";

const L = "/images/energ-plus/lifestyle";

type Props = { params: Promise<{ locale: string }> };
const PATH = ENERG_PATHS.membership;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = getEnergCopy(locale);
  return energMetadata({
    locale,
    path: PATH,
    title: copy.membership.meta.title,
    description: copy.membership.meta.description,
    image: "/images/energ-plus/og/hero-membership-v3.jpg",
    imageAlt: copy.hub.heroAlt,
  });
}

/** ECentra membership request (member prices, optional business), sponsored by Nordora Vital SIA. */
export default async function EnergMembershipPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getEnergCopy(locale);
  const m = copy.membership;
  const story = getEnergStory(locale);
  return (
    <EnergShell
      locale={locale}
      path={PATH}
      active="membership"
      crumbs={[
        { name: "enerG+", path: ENERG_PATHS.hub },
        { name: copy.nav.membership, path: PATH },
      ]}
    >
      <EnergHero
        id="member-h"
        image={`${L}/hero-membership-v3.webp`}
        imageAlt=""
        imagePosition="object-[60%_center]"
        eyebrow={m.eyebrow}
        titleLines={[m.title]}
        lead={m.lead}
      >
        <Magnetic>
          <a href="#member-form" className={energBtnBright}>
            {m.form.title} <Arrow />
          </a>
        </Magnetic>
      </EnergHero>
      <LivingSection tone="sunrise" aria-labelledby="benefits-h" className="py-12 sm:py-16">
        <Container>
          <Reveal>
            <h2 id="benefits-h" className="energ-display text-[clamp(2rem,4.2vw,3.4rem)] text-[var(--e-ink)]">
              {m.benefitsTitle}
            </h2>
          </Reveal>
          <div className="mt-8">
            <FeatureGrid items={m.benefits} columns={m.benefits.length >= 4 ? 4 : 3} />
          </div>
        </Container>
      </LivingSection>
      <ParallaxBand image={ENERG_SCENES.forestFriends.src} alt={copy.sceneAlts.forestFriends} line={story.bands.membership} imagePosition={ENERG_SCENES.forestFriends.position} align="right" />
      <LivingSection tone="sky" wash="band-mint" id="member-form" aria-label={m.form.title} className="scroll-mt-20 py-12 sm:py-16">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="energ-display text-[clamp(2rem,4vw,3.2rem)] text-[var(--e-ink)]">{m.howTitle}</h2>
            <ol className="mt-8 space-y-6">
              {m.how.map((s) => (
                <li key={s.title} className="flex gap-4">
                  <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[var(--e-celadon-deep)] shadow-[0_10px_24px_-12px_rgba(23,38,31,0.55)]">
                    <Spark />
                  </span>
                  <div>
                    <h3 className="font-heading text-[1.08rem] font-semibold text-[var(--e-ink)]">{s.title}</h3>
                    <p className="mt-1 text-[0.98rem] leading-[1.65] text-[var(--e-muted)]">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-10 text-[0.86rem] leading-relaxed text-[var(--e-muted)]">{m.note}</p>
          </div>
          <div className="min-w-0 rounded-[28px] bg-white p-5 shadow-[0_40px_80px_-50px_rgba(23,38,31,0.5)] sm:p-10">
            <EnergMemberForm copy={m.form} locale={locale} privacyHref={proSiteHref(locale, "/privacy")} />
          </div>
        </Container>
      </LivingSection>
    </EnergShell>
  );
}
