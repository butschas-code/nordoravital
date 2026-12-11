import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { Container, energFocus } from "@/components/energ-plus/energ-parts";
import { EnergHero, LivingSection, ParallaxBand } from "@/components/energ-plus/energ-hero";
import { Reveal } from "@/components/motion/reveal";
import { getEnergStory } from "@/lib/energ-plus/story";
import { EnergShell } from "@/components/energ-plus/energ-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { ENERG_PATHS, energHref, getEnergCopy, getJournal } from "@/lib/energ-plus";
import { ENERG_SCENES } from "@/lib/energ-plus/scenes";
import { energMetadata } from "@/lib/energ-plus/metadata";
import { localizedUrl, ROOT_INDEXABLE_ORIGIN } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };
const PATH = ENERG_PATHS.journal;
const L = "/images/energ-plus/lifestyle";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = getEnergCopy(locale);
  return energMetadata({
    locale,
    path: PATH,
    title: copy.journal.meta.title,
    description: copy.journal.meta.description,
    image: "/images/energ-plus/og/hero-journal-v3.jpg",
    imageAlt: copy.hub.heroAlt,
  });
}

/** Journal index: evidence-led articles on graphene clothing, far infrared, circulation-friendly habits. */
export default async function JournalIndexPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getEnergCopy(locale);
  const j = copy.journal;
  const story = getEnergStory(locale);
  const articles = getJournal(locale);
  const [first, ...rest] = articles;

  const blog = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: j.title,
    description: j.meta.description,
    url: localizedUrl(ROOT_INDEXABLE_ORIGIN, locale, PATH),
    inLanguage: locale,
    publisher: { "@type": "Organization", name: "Nordora Vital SIA", url: ROOT_INDEXABLE_ORIGIN },
    blogPost: articles.map((a) => ({
      "@type": "BlogPosting",
      headline: a.title,
      url: localizedUrl(ROOT_INDEXABLE_ORIGIN, locale, ENERG_PATHS.article(a.slug)),
      datePublished: a.meta.published,
      dateModified: a.meta.updated,
      image: `${ROOT_INDEXABLE_ORIGIN}${a.meta.image}`,
      author: { "@type": "Organization", name: "Nordora Vital SIA" },
    })),
  };

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: j.title,
    itemListElement: articles.map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: localizedUrl(ROOT_INDEXABLE_ORIGIN, locale, ENERG_PATHS.article(a.slug)),
      name: a.title,
    })),
  };

  const meta = (minutes: number) => `${minutes} ${j.minutes}`;

  return (
    <EnergShell locale={locale} path={PATH} active="journal" crumbs={[{ name: copy.nav.journal, path: PATH }]}>
      <JsonLd data={[blog, itemList]} />
      <EnergHero
        id="journal-h"
        image={`${L}/hero-journal-v3.webp`}
        imageAlt=""
        imagePosition="object-[66%_center]"
        eyebrow={j.eyebrow}
        titleLines={[j.title]}
        lead={j.lead}
      />
      <LivingSection tone="fresh" aria-label={j.title} className="py-12 sm:py-16">
        <Container>
          <a
            href={energHref(locale, ENERG_PATHS.article(first.slug))}
            className={`lift group grid gap-8 rounded-[32px] bg-white/90 p-4 shadow-[0_40px_80px_-50px_rgba(23,38,31,0.45)] sm:p-6 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-14 ${energFocus}`}
          >
            <div className="energ-zoom relative aspect-[3/2] overflow-hidden rounded-[24px] bg-[var(--e-soft)]">
              <Image src={first.meta.image} alt={first.imageAlt} fill priority sizes="(max-width: 1023px) 92vw, 720px" className="object-cover" />
            </div>
            <div className="px-2 pb-4 lg:pb-0">
              <p className="energ-eyebrow">{first.kicker}</p>
              <h2 className="energ-display mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] text-[var(--e-ink)] group-hover:underline group-hover:decoration-[var(--e-celadon)] group-hover:underline-offset-8">
                {first.title}
              </h2>
              <p className="mt-4 text-[1.05rem] leading-[1.7] text-[var(--e-muted)]">{first.description}</p>
              <p className="mt-4 text-[0.85rem] text-[var(--e-muted)]">{meta(first.meta.minutes)}</p>
            </div>
          </a>
          <ul className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {rest.map((a, i) => (
              <Reveal as="li" key={a.slug} delay={(i % 3) * 0.08}>
                <a href={energHref(locale, ENERG_PATHS.article(a.slug))} className={`group block ${energFocus}`}>
                  <div className="energ-zoom lift relative aspect-[3/2] overflow-hidden rounded-[22px] bg-[var(--e-soft)]">
                    <Image src={a.meta.image} alt={a.imageAlt} fill sizes="(max-width: 767px) 92vw, 420px" className="object-cover" />
                  </div>
                  <p className="energ-eyebrow mt-5">{a.kicker}</p>
                  <h2 className="mt-2 font-heading text-[1.25rem] font-semibold leading-snug text-[var(--e-ink)] group-hover:underline group-hover:decoration-[var(--e-celadon)] group-hover:underline-offset-4">
                    {a.title}
                  </h2>
                  <p className="mt-2 text-[0.96rem] leading-relaxed text-[var(--e-muted)]">{a.description}</p>
                  <p className="mt-3 text-[0.85rem] font-medium text-[var(--e-muted)]">{meta(a.meta.minutes)}</p>
                </a>
              </Reveal>
            ))}
          </ul>
        </Container>
      </LivingSection>
      <ParallaxBand image={ENERG_SCENES.greenhouse.src} alt={copy.sceneAlts.greenhouse} line={story.bands.journal} imagePosition={ENERG_SCENES.greenhouse.position} />
    </EnergShell>
  );
}
