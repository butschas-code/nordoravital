import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Arrow, Container, SizeTable, energBtnBright, energFocus } from "@/components/energ-plus/energ-parts";
import { EnergHero, LivingSection } from "@/components/energ-plus/energ-hero";
import { Magnetic, ParallaxImage } from "@/components/motion/living";
import { LineReveal, Reveal } from "@/components/motion/reveal";
import { ENERG_LIFESTYLE, ENERG_PRODUCTS } from "@/lib/energ-plus/catalog";
import { getEnergStory } from "@/lib/energ-plus/story";
import { EnergShell } from "@/components/energ-plus/energ-shell";
import { ENERG_PATHS, energHref, getEnergCopy } from "@/lib/energ-plus";
import { energMetadata } from "@/lib/energ-plus/metadata";

type Props = { params: Promise<{ locale: string }> };
const PATH = ENERG_PATHS.sizes;
const L = "/images/energ-plus/lifestyle";
const TONES = ["fresh", "sky", "sunrise"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = getEnergCopy(locale);
  return energMetadata({
    locale,
    path: PATH,
    title: copy.sizes.meta.title,
    description: copy.sizes.meta.description,
    image: "/images/energ-plus/og/hero-size-guide-v3.jpg",
    imageAlt: copy.hub.heroAlt,
  });
}

/** Size charts for all three garments with measuring instructions. */
export default async function EnergSizeGuidePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getEnergCopy(locale);
  const s = copy.sizes;
  const story = getEnergStory(locale);
  const blocks = [
    { kind: "socks" as const, id: "socks", title: s.socksTitle, how: s.socksHow, product: "power-socks-plus" as const },
    { kind: "pants" as const, id: "pants", title: s.pantsTitle, how: s.pantsHow, product: "power-pants" as const },
    { kind: "shirt" as const, id: "shirt", title: s.shirtTitle, how: s.shirtHow, product: "power-shirt" as const },
  ];
  return (
    <EnergShell
      locale={locale}
      path={PATH}
      active="sizes"
      crumbs={[
        { name: "enerG+", path: ENERG_PATHS.hub },
        { name: copy.nav.sizes, path: PATH },
      ]}
    >
      <EnergHero
        id="sizes-h"
        image={`${L}/hero-size-guide-v3.webp`}
        imageAlt=""
        imagePosition="object-[86%_center]"
        eyebrow={s.eyebrow}
        titleLines={[s.title]}
        lead={s.lead}
        below={
          <ul className="flex flex-wrap gap-2">
            {blocks.map((b) => (
              <li key={b.id}>
                <a
                  href={`#${b.id}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-white/35 bg-[#17261f]/40 px-4 text-[0.9rem] font-medium text-white transition-colors hover:bg-[#17261f]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {b.title}
                </a>
              </li>
            ))}
          </ul>
        }
      />
      {blocks.map((b, i) => (
        <LivingSection
          key={b.id}
          id={b.id}
          tone={TONES[i % TONES.length]}
          wash={i % 2 ? "band-mint" : "band-wash"}
          aria-labelledby={`${b.id}-h`}
          className="scroll-mt-20 py-14 sm:py-20"
        >
          <Container className="grid items-center gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <Reveal>
              <ParallaxImage
                src={ENERG_PRODUCTS[b.product].images.lifestyle}
                alt=""
                sizes="(max-width: 1023px) 92vw, 480px"
                distance={60}
                className="energ-zoom relative mb-7 aspect-[16/10] rounded-[24px] bg-[var(--e-soft)]"
              />
              <h2 id={`${b.id}-h`} className="energ-display text-[clamp(1.9rem,3.6vw,3rem)] text-[var(--e-ink)]">
                {b.title}
              </h2>
              <p className="mt-4 text-[1.04rem] leading-[1.7] text-[var(--e-graphite)]">{b.how}</p>
              <a
                href={energHref(locale, ENERG_PATHS.product(b.product))}
                className={`mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-[var(--e-celadon-deep)] underline-offset-4 hover:underline ${energFocus}`}
              >
                enerG+ {copy.products[b.product].name} <Arrow />
              </a>
            </Reveal>
            <Reveal delay={0.1} className="min-w-0 rounded-[20px] bg-white/90 shadow-[0_30px_60px_-40px_rgba(23,38,31,0.45)]">
              <SizeTable kind={b.kind} copy={copy} />
            </Reveal>
          </Container>
        </LivingSection>
      ))}
      <section aria-labelledby="wearers-h" className="py-14 sm:py-20">
        <Container className="max-w-[860px]">
          <Reveal>
            <h2 id="wearers-h" className="energ-display text-[clamp(1.9rem,3.6vw,3rem)] text-[var(--e-ink)]">
              {s.wearers.title}
            </h2>
            <p className="mt-4 text-[1.04rem] leading-[1.7] text-[var(--e-graphite)]">{s.wearers.lead}</p>
            <ul className="mt-7 grid gap-3">
              {s.wearers.items.map((item) => (
                <li
                  key={item}
                  className="rounded-[18px] bg-white/90 px-5 py-4 text-[1rem] leading-[1.65] text-[var(--e-ink)] shadow-[0_20px_40px_-34px_rgba(23,38,31,0.45)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>
      <section className="relative isolate overflow-hidden text-white">
        <ParallaxImage src={ENERG_LIFESTYLE.parkWalk} alt="" sizes="(max-width: 1023px) 300vw, 100vw" className="absolute inset-0 -z-20" />
        <div aria-hidden className="hero-scrim absolute inset-0 -z-10" />
        <Container className="flex min-h-[46svh] flex-col justify-end gap-6 py-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <LineReveal as="p" onView lines={[story.bands.sizes]} className="max-w-[18ch] font-heading text-[clamp(2rem,4.6vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em]" />
            <p className="mt-5 max-w-[60ch] text-[1.06rem] leading-[1.7] text-white/88">{s.between}</p>
          </div>
          <Magnetic>
            <a href={energHref(locale, ENERG_PATHS.order)} className={energBtnBright}>
              {copy.ui.orderCta} <Arrow />
            </a>
          </Magnetic>
        </Container>
      </section>
    </EnergShell>
  );
}
