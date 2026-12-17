import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Arrow, Container, FeatureGrid, PriceList, RateNote, energBtnBright, energBtnDark } from "@/components/energ-plus/energ-parts";
import { EnergHero, LivingSection, ParallaxBand } from "@/components/energ-plus/energ-hero";
import { Magnetic } from "@/components/motion/living";
import { getEnergStory } from "@/lib/energ-plus/story";
import { Suspense } from "react";
import { EnergOrderForm, EnergOrderFormFromQuery } from "@/components/energ-plus/energ-order-form";
import { EnergShell } from "@/components/energ-plus/energ-shell";
import { ENERG_PATHS, energHref, getEnergCopy } from "@/lib/energ-plus";
import Image from "next/image";
import { ENERG_PACKAGE, ENERG_PRODUCT_IDS, packageSinglesMyr, type EnergProductId } from "@/lib/energ-plus/catalog";
import { formatEur, formatMyr, getMyrEurRate, myrToEur, type MyrEurRate } from "@/lib/energ-plus/currency";
import type { EnergCopy } from "@/lib/energ-plus/copy/types";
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

/** "€332 (RM 1,499)": euro first, ringgit small in brackets, as everywhere on the enerG+ pages. */
function EurMyr({ myr, rate, locale, big = false }: { myr: number; rate: MyrEurRate; locale: string; big?: boolean }) {
  return (
    <>
      <span className={big ? "font-heading text-[clamp(2rem,4vw,2.6rem)] font-bold leading-none" : "font-semibold"}>
        {formatEur(myrToEur(myr, rate), locale)}
      </span>{" "}
      <span className="text-[0.82rem] font-normal text-[var(--e-muted)]">({formatMyr(myr, locale)})</span>
    </>
  );
}

/** The Performance Wear Package: what's in it, why it's good value, and a link that preselects it in the form. */
function PackageOffer({ copy, rate, locale, href }: { copy: EnergCopy; rate: MyrEurRate; locale: string; href: string }) {
  const p = copy.order.packageOffer;
  const singles = packageSinglesMyr();
  const saved = singles - ENERG_PACKAGE.priceMyr;
  const pct = String(Math.round((saved / singles) * 100));
  const amount = (myr: number) => `${formatEur(myrToEur(myr, rate), locale)} (${formatMyr(myr, locale)})`;
  const photo = "relative overflow-hidden rounded-[24px] shadow-[0_30px_60px_-40px_rgba(23,38,31,0.55)]";
  return (
    <LivingSection tone="fresh" aria-labelledby="package-h" className="py-12 sm:py-16">
      <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="grid grid-cols-2 grid-rows-2 gap-3 sm:gap-4">
          <div className={`${photo} row-span-2 min-h-full`}>
            <Image src={`${L}/shirt-run-v3.webp`} alt="" fill sizes="(max-width: 1023px) 50vw, 400px" className="object-cover" />
          </div>
          <div className={`${photo} aspect-[4/3]`}>
            <Image src={`${L}/pants-yoga-v3.webp`} alt="" fill sizes="(max-width: 1023px) 50vw, 400px" className="object-cover" />
          </div>
          <div className={`${photo} aspect-[4/3]`}>
            <Image src={`${L}/socks-kitchen-v3.webp`} alt="" fill sizes="(max-width: 1023px) 50vw, 400px" className="object-cover" />
          </div>
        </div>
        <div>
          <p className="text-[0.85rem] font-semibold uppercase tracking-[0.12em] text-[var(--e-celadon-deep)]">{p.eyebrow}</p>
          <h2 id="package-h" className="energ-display mt-3 text-[clamp(1.8rem,3.6vw,2.8rem)] text-[var(--e-ink)]">
            {p.title}
          </h2>
          <p className="mt-4 text-[1.05rem] leading-[1.7] text-[var(--e-muted)]">{p.lead}</p>
          <ul className="mt-5 space-y-2">
            {p.items.map((item) => (
              <li key={item} className="flex gap-3 text-[1rem] text-[var(--e-ink)]">
                <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--e-celadon-deep)]" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[1rem] leading-[1.7] text-[var(--e-muted)]">{p.why}</p>
          <div className="mt-6 rounded-[20px] bg-white/90 p-5">
            <p className="text-[0.85rem] text-[var(--e-muted)]">{p.priceLabel}</p>
            <p className="mt-1 text-[var(--e-ink)]">
              <EurMyr myr={ENERG_PACKAGE.priceMyr} rate={rate} locale={locale} big />
            </p>
            <p className="mt-3 text-[0.92rem] text-[var(--e-muted)]">
              <span className="line-through decoration-[var(--e-muted)]/60">{p.singles.replace("{amount}", amount(singles))}</span>
            </p>
            <p className="mt-1 text-[0.98rem] font-semibold text-[var(--e-celadon-deep)]">
              {p.save.replace("{amount}", amount(saved)).replace("{pct}", pct)}
            </p>
            <p className="mt-3 text-[0.88rem] leading-relaxed text-[var(--e-muted)]">{p.registration}</p>
          </div>
          <a href={href} className={`${energBtnDark} mt-6 bg-[var(--e-ink)]`}>
            {p.cta} <Arrow />
          </a>
        </div>
      </Container>
    </LivingSection>
  );
}

/** Order request: no web shop. Visitors send their selection; we order together in a short online call. */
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
        eyebrow={copy.hub.launch.badge}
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

      <PackageOffer copy={copy} rate={rate} locale={locale} href={`${energHref(locale, PATH)}?package=1#order-form`} />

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
              <div>
                <h3 className="mb-2 font-heading text-[1rem] font-semibold text-[var(--e-ink)]">enerG+ {o.form.package.title}</h3>
                <div className="rounded-[16px] border-2 border-[var(--e-celadon-deep)] bg-[var(--e-celadon-wash)] p-4">
                  <p className="text-[0.85rem] text-[var(--e-muted)]">{o.form.package.summary}</p>
                  <p className="mt-2 text-[1.05rem] text-[var(--e-ink)]">
                    <EurMyr myr={ENERG_PACKAGE.priceMyr} rate={rate} locale={locale} />
                  </p>
                </div>
              </div>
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
