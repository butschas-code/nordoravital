import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Arrow, Container, FeatureGrid, energBtnBright } from "@/components/energ-plus/energ-parts";
import { EnergHero, LivingSection } from "@/components/energ-plus/energ-hero";
import { Magnetic } from "@/components/motion/living";
import { Reveal } from "@/components/motion/reveal";
import { EnergMemberForm } from "@/components/energ-plus/energ-member-form";
import { EnergShell } from "@/components/energ-plus/energ-shell";
import { ENERG_PATHS, getEnergCopy } from "@/lib/energ-plus";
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

/** ECentra sales-partner enquiry ("share enerG+"), sponsored by Nordora Vital SIA. */
export default async function EnergMembershipPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getEnergCopy(locale);
  const m = copy.membership;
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
            {m.cta} <Arrow />
          </a>
        </Magnetic>
      </EnergHero>
      <LivingSection tone="sunrise" aria-labelledby="how-h" className="py-12 sm:py-16">
        <Container>
          <Reveal>
            <h2 id="how-h" className="energ-display text-[clamp(2rem,4.2vw,3.4rem)] text-[var(--e-ink)]">
              {m.howTitle}
            </h2>
          </Reveal>
          <div className="mt-8">
            <FeatureGrid items={m.how} columns={3} />
          </div>
        </Container>
      </LivingSection>
      <LivingSection tone="sky" wash="band-mint" id="member-form" aria-labelledby="ask-h" className="scroll-mt-20 py-12 sm:py-16">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 id="ask-h" className="energ-display text-[clamp(2rem,4vw,3.2rem)] text-[var(--e-ink)]">{m.askTitle}</h2>
            <p className="mt-6 max-w-[48ch] text-[1.05rem] leading-[1.7] text-[var(--e-muted)]">{m.askLead}</p>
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
