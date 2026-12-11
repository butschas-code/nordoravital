import type { Metadata } from "next";
import Image from "@/components/photo";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Arrow, Container, FaqList, ProductCard, energFocus } from "@/components/energ-plus/energ-parts";
import { EnergHero, LivingSection, ParallaxBand } from "@/components/energ-plus/energ-hero";
import { EnergShell } from "@/components/energ-plus/energ-shell";
import { Aurora } from "@/components/motion/ambient";
import { Reveal } from "@/components/motion/reveal";
import { getEnergStory } from "@/lib/energ-plus/story";
import { JsonLd } from "@/components/seo/json-ld";
import { ENERG_LOCALES } from "@/i18n/routing";
import {
  ENERG_PATHS,
  JOURNAL_SLUGS,
  energHref,
  getEnergCopy,
  getJournal,
  getJournalArticle,
  type JournalSlug,
} from "@/lib/energ-plus";
import { getMyrEurRate } from "@/lib/energ-plus/currency";
import { ENERG_SCENES, wideVersion } from "@/lib/energ-plus/scenes";
import { energMetadata } from "@/lib/energ-plus/metadata";
import { localizedUrl, ROOT_INDEXABLE_ORIGIN } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export const revalidate = 86400;

export function generateStaticParams() {
  return ENERG_LOCALES.flatMap((locale) => JOURNAL_SLUGS.map((slug) => ({ locale, slug })));
}

function isSlug(value: string): value is JournalSlug {
  return (JOURNAL_SLUGS as readonly string[]).includes(value);
}

function ogFor(image: string) {
  const name = image.split("/").pop()?.replace(".webp", "") ?? "hub";
  return `/images/energ-plus/og/${name}.jpg`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isSlug(slug)) return {};
  const a = getJournalArticle(locale, slug);
  return energMetadata({
    locale,
    path: ENERG_PATHS.article(slug),
    title: a.title,
    description: a.description,
    image: ogFor(a.meta.image),
    imageAlt: a.imageAlt,
    type: "article",
  });
}

function formatDate(date: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
}

/** Journal article: answer-first sections, key takeaways, FAQ, sources and related products. */
export default async function JournalArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isSlug(slug)) notFound();
  setRequestLocale(locale);
  const copy = getEnergCopy(locale);
  const j = copy.journal;
  const story = getEnergStory(locale);
  const a = getJournalArticle(locale, slug);
  const rate = await getMyrEurRate();
  const path = ENERG_PATHS.article(slug);
  const url = localizedUrl(ROOT_INDEXABLE_ORIGIN, locale, path);
  const related = getJournal(locale)
    .filter((x) => x.slug !== slug)
    .slice(0, 3);
  // A wide landscape photograph that is not already the hero or a related card on this page.
  const used = new Set([a.meta.image, ...related.map((r) => r.meta.image)]);
  const bandImage =
    (["coastMorning", "lakeStretch", "greenhouse", "riverBike"] as const).find((k) => !used.has(ENERG_SCENES[k].src)) ?? "coastMorning";

  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.title,
    description: a.description,
    url,
    mainEntityOfPage: url,
    inLanguage: locale,
    image: `${ROOT_INDEXABLE_ORIGIN}${a.meta.image}`,
    datePublished: a.meta.published,
    dateModified: a.meta.updated,
    author: { "@type": "Organization", name: "Nordora Vital SIA", url: ROOT_INDEXABLE_ORIGIN },
    publisher: { "@type": "Organization", name: "Nordora Vital SIA", url: ROOT_INDEXABLE_ORIGIN },
    citation: a.meta.sources.map((s) => ({ "@type": "CreativeWork", name: s.label, url: s.url })),
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["#takeaways"] },
  };

  return (
    <EnergShell
      locale={locale}
      path={path}
      active="journal"
      crumbs={[
        { name: copy.nav.journal, path: ENERG_PATHS.journal },
        { name: a.title, path },
      ]}
    >
      <JsonLd data={ld} faq={a.faq.map((f) => ({ question: f.q, answer: f.a }))} />
      <article>
        <EnergHero id="article-h" image={wideVersion(a.meta.image)} imageAlt={a.imageAlt} eyebrow={a.kicker} titleLines={[a.title]} lead={a.description}
          titleClassName="max-w-[22ch] font-heading text-[clamp(2.3rem,5.4vw,4.6rem)] font-bold leading-[1.02] tracking-[-0.03em] [text-wrap:balance]"
        >
          <p className="text-[0.92rem] font-medium text-white/85">
            {j.published} <time dateTime={a.meta.published}>{formatDate(a.meta.published, locale)}</time>
            {a.meta.updated !== a.meta.published ? (
              <>
                {" "}· {j.updated} <time dateTime={a.meta.updated}>{formatDate(a.meta.updated, locale)}</time>
              </>
            ) : null}{" "}
            · {a.meta.minutes} {j.minutes} · Nordora Vital
          </p>
        </EnergHero>

        <div className="relative isolate overflow-hidden">
          <Aurora tone="fresh" className="h-[900px] opacity-70" />
        <Container className="max-w-[760px] pb-16 pt-12">
          <section id="takeaways" aria-labelledby="takeaways-h" className="band-mint relative rounded-[28px] p-6 shadow-[0_40px_80px_-50px_rgba(23,38,31,0.5)] ring-1 ring-white sm:p-8">
            <h2 id="takeaways-h" className="font-heading text-[1.1rem] font-bold text-[var(--e-ink)]">
              {j.keyTakeaways}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {a.takeaways.map((t) => (
                <li key={t} className="flex gap-3 text-[1rem] leading-[1.65] text-[var(--e-ink)]">
                  <span aria-hidden className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--e-celadon-deep)]" />
                  {t}
                </li>
              ))}
            </ul>
          </section>

          {a.sections.map((s) => (
            <section key={s.heading} className="mt-14">
              <h2 className="energ-display text-[clamp(1.5rem,2.8vw,2rem)] text-[var(--e-ink)]">{s.heading}</h2>
              {s.answer ? <p className="mt-4 text-[1.12rem] font-medium leading-[1.65] text-[var(--e-ink)]">{s.answer}</p> : null}
              <div className="energ-prose mt-4 text-[1.05rem] leading-[1.8] text-[var(--e-graphite)]">
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {s.bullets ? (
                <ul className="mt-5 space-y-2.5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-[1.02rem] leading-[1.7] text-[var(--e-graphite)]">
                      <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--e-celadon-deep)]" />
                      {b}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <section aria-labelledby="a-faq" className="mt-16">
            <h2 id="a-faq" className="energ-display text-[clamp(1.5rem,2.8vw,2rem)] text-[var(--e-ink)]">
              {copy.ui.questions}
            </h2>
            <div className="mt-6">
              <FaqList items={a.faq} />
            </div>
          </section>

          <section aria-labelledby="a-sources" className="mt-14 border-t border-[var(--e-line)] pt-8">
            <h2 id="a-sources" className="font-heading text-[1.05rem] font-bold text-[var(--e-ink)]">
              {j.sources}
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-[0.92rem] leading-relaxed text-[var(--e-muted)]">
              {a.meta.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} rel="noopener" className={`underline underline-offset-4 hover:text-[var(--e-ink)] ${energFocus}`}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        </Container>
        </div>
      </article>

      <ParallaxBand image={ENERG_SCENES[bandImage].src} alt={copy.sceneAlts[bandImage]} line={story.bands.journal} imagePosition={ENERG_SCENES[bandImage].position} />

      <LivingSection tone="sky" wash="band-mint" aria-labelledby="a-products" className="py-14 sm:py-20">
        <Container>
          <h2 id="a-products" className="energ-display text-[clamp(1.6rem,3vw,2.2rem)] text-[var(--e-ink)]">
            {j.productsTitle}
          </h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {a.meta.products.map((p) => (
              <ProductCard key={p} id={p} locale={locale} copy={copy} rate={rate} />
            ))}
          </div>
        </Container>
      </LivingSection>

      <LivingSection tone="sunrise" aria-labelledby="a-related" className="py-14 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="a-related" className="energ-display text-[clamp(1.6rem,3vw,2.2rem)] text-[var(--e-ink)]">
              {j.related}
            </h2>
            <a
              href={energHref(locale, ENERG_PATHS.journal)}
              className={`inline-flex min-h-11 items-center gap-2 font-semibold text-[var(--e-celadon-deep)] underline-offset-4 hover:underline ${energFocus}`}
            >
              {j.backToJournal} <Arrow />
            </a>
          </div>
          <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {related.map((r, i) => (
              <Reveal as="li" key={r.slug} delay={i * 0.08}>
                <a href={energHref(locale, ENERG_PATHS.article(r.slug))} className={`group block ${energFocus}`}>
                  <div className="energ-zoom lift relative aspect-[3/2] overflow-hidden rounded-[22px] bg-[var(--e-soft)]">
                    <Image src={wideVersion(r.meta.image)} alt={r.imageAlt} fill sizes="(max-width: 767px) 92vw, 400px" className="object-cover" />
                  </div>
                  <h3 className="mt-4 font-heading text-[1.15rem] font-semibold leading-snug text-[var(--e-ink)] group-hover:underline group-hover:underline-offset-4">
                    {r.title}
                  </h3>
                </a>
              </Reveal>
            ))}
          </ul>
        </Container>
      </LivingSection>
    </EnergShell>
  );
}
