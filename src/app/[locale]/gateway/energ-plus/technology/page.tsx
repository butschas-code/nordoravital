import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Arrow, Container, energBtnBright, energFocus } from "@/components/energ-plus/energ-parts";
import { EnergHero, LivingSection, ParallaxBand } from "@/components/energ-plus/energ-hero";
import { DiscMark, FabricStory } from "@/components/energ-plus/energ-story";
import { Aurora } from "@/components/motion/ambient";
import { Magnetic } from "@/components/motion/living";
import { Reveal } from "@/components/motion/reveal";
import { getEnergStory } from "@/lib/energ-plus/story";
import { EnergShell } from "@/components/energ-plus/energ-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { ENERG_PATHS, energHref, getEnergCopy, getJournal } from "@/lib/energ-plus";
import { ENERG_LIFESTYLE } from "@/lib/energ-plus/catalog";
import { ENERG_SCENES } from "@/lib/energ-plus/scenes";
import { energMetadata } from "@/lib/energ-plus/metadata";
import { localizedUrl, ROOT_INDEXABLE_ORIGIN } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };
const PATH = ENERG_PATHS.technology;
const L = "/images/energ-plus/lifestyle";
/** Journal articles that go deeper into the science. */
const RESEARCH_SLUGS: string[] = ["what-is-graphene-clothing", "far-infrared-clothing-what-science-says", "terahertz-patch-in-clothing"];
const focusLight = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = getEnergCopy(locale).technology;
  return energMetadata({
    locale,
    path: PATH,
    title: t.meta.title,
    description: t.meta.description,
    image: "/images/energ-plus/og/fabric-macro-v3.jpg",
    imageAlt: t.macroAlt,
  });
}

/** The active fabric explained: graphene, far infrared, terahertz patches, lining, with a glossary. */
export default async function EnergTechnologyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getEnergCopy(locale);
  const t = copy.technology;
  const url = localizedUrl(ROOT_INDEXABLE_ORIGIN, locale, PATH);
  const story = getEnergStory(locale);
  const terahertzIndex = t.sections.findIndex((s) => s.id === "terahertz");
  /** One photograph per section: the fabric, the print inside, the patch on the sole, warmth on the move. */
  const STORY_IMAGES = [
    { src: `${L}/pants-inside-v3.webp`, alt: copy.products["power-pants"].imageAlts[3] ?? "" },
    { src: ENERG_LIFESTYLE.winter, alt: copy.howToWear.winterAlt },
    { src: `${L}/socks-detail-v3.webp`, alt: copy.products["power-socks-plus"].imageAlts[2] ?? "" },
    { src: `${L}/pants-nordic-walk-v3.webp`, alt: copy.products["power-pants"].imageAlts[2] ?? "" },
  ];

  const articles = getJournal(locale).filter((a) => RESEARCH_SLUGS.includes(a.slug));
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: t.title,
      description: t.meta.description,
      url,
      inLanguage: locale,
      image: `${ROOT_INDEXABLE_ORIGIN}${ENERG_LIFESTYLE.macro}`,
      author: { "@type": "Organization", name: "Nordora Vital SIA" },
      publisher: { "@type": "Organization", name: "Nordora Vital SIA", url: ROOT_INDEXABLE_ORIGIN },
      about: ["Graphene", "Far infrared", "Terahertz radiation", "Functional textiles"].map((name) => ({ "@type": "Thing", name })),
      dateModified: "2026-12-11",
      citation: t.research.sources.map((src) => ({ "@type": "CreativeWork", name: src.label, url: src.url })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: t.sections.map((s) => ({
        "@type": "Question",
        name: s.title,
        acceptedAnswer: { "@type": "Answer", text: s.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      name: t.glossaryTitle,
      url: `${url}#glossary`,
      hasDefinedTerm: t.glossary.map((g) => ({ "@type": "DefinedTerm", name: g.term, description: g.definition })),
    },
  ];

  return (
    <EnergShell
      locale={locale}
      path={PATH}
      active="technology"
      crumbs={[
        { name: "enerG+", path: ENERG_PATHS.hub },
        { name: copy.nav.technology, path: PATH },
      ]}
    >
      <JsonLd data={ld} />
      <EnergHero
        id="tech-h"
        image={ENERG_LIFESTYLE.macro}
        imageAlt={t.macroAlt}
        imagePosition="object-[55%_center]"
        eyebrow={t.eyebrow}
        titleLines={[t.title]}
        lead={t.lead}
        below={
          <nav aria-label={copy.ui.onThisPage}>
            <ul className="flex flex-wrap gap-2">
              {t.sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={`inline-flex min-h-11 items-center rounded-full border border-white/35 bg-[#17261f]/40 px-4 text-[0.9rem] font-medium text-white transition-colors hover:bg-[#17261f]/60 ${focusLight}`}
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      {/* Sticky scroll story: the image stays, each layer of the fabric scrolls past it. */}
      <LivingSection tone="fresh" aria-label={t.title} className="pb-14 pt-12 sm:pb-20">
        <Container>
          <FabricStory
            headingLevel="h2"
            overlay={terahertzIndex >= 0 ? terahertzIndex : undefined}
            points={t.sections.map((s) => ({ id: s.id, title: s.title, answer: s.answer, body: s.body[0] ?? "", more: s.body.slice(1) }))}
            images={t.sections.map((_, i) => STORY_IMAGES[i % STORY_IMAGES.length])}
          />
        </Container>
      </LivingSection>

      {/* How the fabric is made, then the lab reports behind it. */}
      <LivingSection tone="sky" wash="band-mint" id="made" aria-labelledby="made-h" className="scroll-mt-24 py-14 sm:py-20">
        <Container>
          <Reveal>
            <p className="text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-[var(--e-celadon-deep)]">{t.made.eyebrow}</p>
            <h2 id="made-h" className="energ-display mt-3 max-w-[20ch] text-[clamp(2.1rem,4.4vw,3.6rem)] text-[var(--e-ink)]">
              {t.made.title}
            </h2>
            <p className="mt-5 max-w-[60ch] text-[1.08rem] leading-[1.7] text-[var(--e-graphite)]">{t.made.lead}</p>
          </Reveal>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {t.made.steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.06} className="h-full">
                <div className="relative h-full rounded-[22px] border border-white/70 bg-white/90 p-6 shadow-[0_20px_50px_-36px_rgba(23,38,31,0.35)]">
                  <span aria-hidden className="font-heading text-[2rem] font-bold leading-none text-[var(--e-celadon-deep)]/35">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-heading text-[1.1rem] font-semibold text-[var(--e-ink)]">{step.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-[1.6] text-[var(--e-muted)]">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal>
            <p className="mt-8 max-w-[70ch] text-[1rem] leading-[1.7] text-[var(--e-graphite)]">{t.made.origin}</p>
          </Reveal>

          <Reveal>
            <h2 id="tested-h" className="energ-display mt-16 text-[clamp(1.9rem,3.8vw,3rem)] text-[var(--e-ink)]">{t.tested.title}</h2>
            <p className="mt-4 max-w-[60ch] text-[1.05rem] leading-[1.7] text-[var(--e-graphite)]">{t.tested.lead}</p>
          </Reveal>
          <ul aria-labelledby="tested-h" className="mt-8 grid gap-4 md:grid-cols-2">
            {t.tested.reports.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-[24px] bg-white p-6 shadow-[0_30px_60px_-40px_rgba(23,38,31,0.45)] sm:p-8">
                  <p className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-[var(--e-muted)]">{r.label}</p>
                  <h3 className="mt-2 font-heading text-[clamp(1.5rem,2.6vw,2rem)] font-bold text-[var(--e-ink)]">{r.title}</h3>
                  <p className="mt-3 text-[1rem] leading-[1.65] text-[var(--e-graphite)]">{r.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {r.facts.map((f) => (
                      <li key={f} className="rounded-full bg-[var(--e-soft)] px-3 py-1.5 text-[0.82rem] font-medium text-[var(--e-ink)]">
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ul>
          <p className="mt-6 max-w-[70ch] text-[0.9rem] leading-[1.6] text-[var(--e-muted)]">{t.tested.note}</p>
        </Container>
      </LivingSection>

      <ParallaxBand image={ENERG_SCENES.lakeStretch.src} alt={copy.sceneAlts.lakeStretch} line={story.bands.technology} imagePosition={ENERG_SCENES.lakeStretch.position} align="right" />

      {/* enerG+ versus an ordinary warm layer: the one table that explains the difference. */}
      <LivingSection tone="fresh" aria-labelledby="diff-h" className="py-14 sm:py-20">
        <Container>
          <Reveal>
            <h2 id="diff-h" className="energ-display max-w-[22ch] text-[clamp(2.1rem,4.4vw,3.6rem)] text-[var(--e-ink)]">
              {t.difference.title}
            </h2>
          </Reveal>
          {/* Phones: one card per row, enerG+ answer highlighted. */}
          <Reveal delay={0.1} className="mt-10 sm:hidden">
            <ul className="grid gap-3">
              {t.difference.rows.map((r) => (
                <li key={r.label} className="overflow-hidden rounded-[20px] bg-white/90 ring-1 ring-[var(--e-line)]">
                  <p className="px-5 pt-4 font-heading text-[1.05rem] font-semibold text-[var(--e-ink)]">{r.label}</p>
                  <div className="px-5 pb-3 pt-2">
                    <p className="text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-[var(--e-muted)]">{t.difference.plain}</p>
                    <p className="mt-1 text-[0.98rem] leading-[1.55] text-[var(--e-muted)]">{r.plain}</p>
                  </div>
                  <div className="bg-[#eef3ef] px-5 py-3">
                    <p className="text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-[var(--e-celadon-deep)]">{t.difference.energ}</p>
                    <p className="mt-1 text-[0.98rem] font-medium leading-[1.55] text-[var(--e-ink)]">{r.energ}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 hidden overflow-hidden rounded-[24px] bg-white/90 ring-1 ring-[var(--e-line)] sm:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--e-line)]">
                  <th scope="col" className="p-5 text-[0.85rem] font-semibold uppercase tracking-[0.12em] text-[var(--e-muted)]">
                    <span className="sr-only">{t.difference.title}</span>
                  </th>
                  <th scope="col" className="p-5 font-heading text-[1.05rem] font-semibold text-[var(--e-muted)]">{t.difference.plain}</th>
                  <th scope="col" className="bg-[#eef3ef] p-5 font-heading text-[1.05rem] font-semibold text-[var(--e-ink)]">{t.difference.energ}</th>
                </tr>
              </thead>
              <tbody>
                {t.difference.rows.map((r) => (
                  <tr key={r.label} className="border-b border-[var(--e-line)] last:border-0">
                    <th scope="row" className="p-5 align-top font-semibold text-[var(--e-ink)]">{r.label}</th>
                    <td className="p-5 align-top text-[var(--e-muted)]">{r.plain}</td>
                    <td className="bg-[#eef3ef] p-5 align-top font-medium text-[var(--e-ink)]">{r.energ}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </Container>
      </LivingSection>

      {/* What research says: neutral, cited, about far infrared in general. */}
      <LivingSection tone="sky" wash="band-mint" id="research" aria-labelledby="research-h" className="scroll-mt-24 py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <Reveal>
              <h2 id="research-h" className="energ-display text-[clamp(2.1rem,4.4vw,3.6rem)] text-[var(--e-ink)]">
                {t.research.title}
              </h2>
              <p className="mt-5 max-w-[50ch] text-[1.1rem] leading-[1.7] text-[var(--e-graphite)]">{t.research.lead}</p>
              <p className="mt-6 max-w-[50ch] rounded-[18px] bg-white/85 p-5 text-[0.98rem] leading-[1.65] text-[var(--e-ink)] ring-1 ring-[var(--e-line)]">
                {t.research.disclaimer}
              </p>
              <div className="mt-8">
                <p className="font-heading text-[1.05rem] font-semibold text-[var(--e-ink)]">{t.researchCta}</p>
                <ul className="mt-3 space-y-2">
                  {articles.map((a) => (
                    <li key={a.slug}>
                      <a href={energHref(locale, ENERG_PATHS.article(a.slug))} className={`inline-flex items-center gap-2 font-semibold text-[var(--e-celadon-deep)] underline-offset-4 hover:underline ${energFocus}`}>
                        {a.title} <Arrow />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <div>
              <ul className="divide-y divide-[var(--e-line)] border-y border-[var(--e-line)]">
                {t.research.items.map((item, i) => (
                  <Reveal as="li" key={item.title} delay={i * 0.05} className="py-5">
                    <h3 className="font-heading text-[1.15rem] font-semibold text-[var(--e-ink)]">{item.title}</h3>
                    <p className="mt-2 text-[1rem] leading-[1.7] text-[var(--e-graphite)]">{item.body}</p>
                  </Reveal>
                ))}
              </ul>
              <h3 className="mt-8 font-heading text-[1.05rem] font-semibold text-[var(--e-ink)]">{t.research.sourcesTitle}</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-[0.9rem] leading-[1.6] text-[var(--e-muted)]">
                {t.research.sources.map((src) => (
                  <li key={src.url}>
                    <a href={src.url} rel="noopener noreferrer" target="_blank" className={`underline decoration-[var(--e-line)] underline-offset-4 hover:text-[var(--e-ink)] ${energFocus}`}>
                      {src.label}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </LivingSection>

      <LivingSection tone="sky" wash="band-mint" id="glossary" aria-labelledby="glossary-h" className="scroll-mt-24 py-14 sm:py-20">
        <Container>
          <Reveal>
            <h2 id="glossary-h" className="energ-display text-[clamp(2.2rem,4.6vw,3.8rem)] text-[var(--e-ink)]">
              {t.glossaryTitle}
            </h2>
          </Reveal>
          <dl className="mt-10 grid gap-4 md:grid-cols-2">
            {t.glossary.map((g, i) => (
              <Reveal key={g.term} delay={(i % 2) * 0.08} className="h-full">
                <div className="lift h-full rounded-[24px] border border-white/70 bg-white/90 p-6 sm:p-7">
                  <dt className="font-heading text-[1.15rem] font-semibold text-[var(--e-ink)]">{g.term}</dt>
                  <dd className="mt-2 text-[0.98rem] leading-[1.65] text-[var(--e-muted)]">{g.definition}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </Container>
      </LivingSection>

      <section aria-labelledby="not-h" className="grain band-deep relative isolate overflow-hidden py-20 text-white sm:py-28">
        <Aurora tone="deep" />
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <Reveal>
            <DiscMark className="mb-6 w-24" />
            <h2 id="not-h" className="energ-display text-[clamp(2rem,4vw,3.2rem)]">
              {t.notTitle}
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <ul className="space-y-3">
              {t.notList.map((n) => (
                <li key={n} className="flex gap-3 text-[1.02rem] leading-[1.7] text-white/85">
                  <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9dccb]" />
                  {n}
                </li>
              ))}
            </ul>
            <Magnetic className="mt-10">
              <a href={energHref(locale, ENERG_PATHS.hub) + "#range"} className={energBtnBright}>
                {copy.hub.primaryCta} <Arrow />
              </a>
            </Magnetic>
          </Reveal>
        </Container>
      </section>
    </EnergShell>
  );
}
