import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Arrow, Container, FeatureGrid, PriceList, RateNote, energBtnBright } from "@/components/energ-plus/energ-parts";
import { EnergHero, LivingSection, ParallaxBand } from "@/components/energ-plus/energ-hero";
import { Magnetic } from "@/components/motion/living";
import { getEnergStory } from "@/lib/energ-plus/story";
import { Suspense } from "react";
import { EnergOrderForm, EnergOrderFormFromQuery } from "@/components/energ-plus/energ-order-form";
import { EnergShell } from "@/components/energ-plus/energ-shell";
import { ENERG_PATHS, energHref, getEnergCopy } from "@/lib/energ-plus";
import { ENERG_PRODUCT_IDS, type EnergProductId } from "@/lib/energ-plus/catalog";
import { getMyrEurRate } from "@/lib/energ-plus/currency";
import { ENERG_SCENES } from "@/lib/energ-plus/scenes";
import { energMetadata } from "@/lib/energ-plus/metadata";
import { proSiteHref } from "@/lib/root-site";

type Props = { params: Promise<{ locale: string }> };
const PATH = ENERG_PATHS.order;
const L = "/images/energ-plus/lifestyle";
export const revalidate = 86400;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = getEnergCopy(locale);
  return energMetadata({
    locale,
    path: PATH,
    title: copy.order.meta.title,
    description: copy.order.meta.description,
    image: "/images/energ-plus/og/hero-order-v3.jpg",
    imageAlt: copy.hub.heroAlt,
  });
}

/** Order request: no web shop. Visitors send their selection; we confirm by email before anything is ordered. */
export default async function EnergOrderPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getEnergCopy(locale);
  const o = copy.order;
  const story = getEnergStory(locale);
  const rate = await getMyrEurRate();
  const names = Object.fromEntries(ENERG_PRODUCT_IDS.map((id) => [id, copy.products[id].name])) as Record<
    EnergProductId,
    string
  >;

  const formProps = {
    copy: o.form,
    productNames: names,
    colours: copy.colours,
    locale,
    rate,
    privacyHref: proSiteHref(locale, "/privacy"),
    sizeGuideHref: energHref(locale, ENERG_PATHS.sizes),
  };

  return (
    <EnergShell
      locale={locale}
      path={PATH}
      active="order"
      crumbs={[
        { name: "enerG+", path: ENERG_PATHS.hub },
        { name: copy.nav.order, path: PATH },
      ]}
    >
      <EnergHero
        id="order-h"
        image={`${L}/hero-order-v3.webp`}
        imageAlt=""
        imagePosition="object-[56%_center]"
        eyebrow={o.eyebrow}
        titleLines={[o.title]}
        lead={o.lead}
        size="compact"
        below={
          <ol className="flex flex-wrap gap-x-5 gap-y-2 text-[0.9rem] font-medium text-white/85">
            {o.steps.map((step) => (
              <li key={step.title}>{step.title}</li>
            ))}
          </ol>
        }
      >
        <Magnetic>
          <a href="#order-form" className={energBtnBright}>
            {o.form.title} <Arrow />
          </a>
        </Magnetic>
      </EnergHero>

      <LivingSection tone="sky" wash="band-mint" id="order-form" aria-label={o.form.title} className="scroll-mt-20 py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
          <div className="min-w-0 rounded-[28px] bg-white p-5 shadow-[0_40px_80px_-50px_rgba(23,38,31,0.5)] sm:p-9">
            <Suspense fallback={<EnergOrderForm {...formProps} />}>
              <EnergOrderFormFromQuery {...formProps} />
            </Suspense>
          </div>
          <aside aria-labelledby="prices-h" className="rounded-[28px] bg-white/90 p-6 lg:sticky lg:top-24 lg:self-start">
            <h2 id="prices-h" className="font-heading text-[1.3rem] font-bold text-[var(--e-ink)]">
              {o.pricesTitle}
            </h2>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--e-muted)]">{o.pricesLead}</p>
            <div className="mt-6 space-y-6">
              {ENERG_PRODUCT_IDS.map((id) => (
                <div key={id}>
                  <h3 className="mb-2 font-heading text-[1rem] font-semibold text-[var(--e-ink)]">enerG+ {names[id]}</h3>
                  <PriceList id={id} copy={copy} rate={rate} locale={locale} />
                </div>
              ))}
            </div>
            <div className="mt-5">
              <RateNote copy={copy} rate={rate} locale={locale} />
            </div>
          </aside>
        </Container>
      </LivingSection>

      <LivingSection tone="sunrise" aria-label={o.eyebrow} className="py-12 sm:py-16">
        <Container>
          <FeatureGrid items={o.steps} columns={o.steps.length >= 4 ? 4 : 3} />
        </Container>
      </LivingSection>

      <ParallaxBand image={ENERG_SCENES.kitchenDance.src} alt={copy.sceneAlts.kitchenDance} line={story.bands.order} imagePosition={ENERG_SCENES.kitchenDance.position} />

      <LivingSection tone="fresh" aria-labelledby="after-h" className="py-12 sm:py-16">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2 id="after-h" className="energ-display text-[clamp(1.5rem,2.8vw,2rem)] text-[var(--e-ink)]">
            {o.afterTitle}
          </h2>
          <div>
            <ul className="space-y-3">
              {o.after.map((a) => (
                <li key={a} className="flex gap-3 text-[1rem] leading-[1.7] text-[var(--e-muted)]">
                  <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--e-celadon-deep)]" />
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.9rem] text-[var(--e-muted)]">{o.sellerNote}</p>
          </div>
        </Container>
      </LivingSection>
    </EnergShell>
  );
}
