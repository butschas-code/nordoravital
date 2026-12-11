import Image from "@/components/photo";
import { wideVersion } from "@/lib/energ-plus/scenes";
import { Aurora } from "@/components/motion/ambient";
import { Reveal } from "@/components/motion/reveal";
import { ENERG_PATHS, energHref, getEnergCopy, getJournal } from "@/lib/energ-plus";
import { ROOT_ANCHORS } from "@/lib/root-site";

/** Homepage teaser for the Journal: the newest articles, linked to their pages. */
export function RootJournal({ locale }: { locale: string }) {
  const copy = getEnergCopy(locale);
  const j = copy.journal;
  const articles = getJournal(locale).slice(0, 4);
  return (
    <section
      id={ROOT_ANCHORS.guides}
      aria-labelledby="root-journal-title"
      className="band-wash relative isolate overflow-hidden px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <Aurora tone="fresh" />
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[46rem]">
            <h2
              id="root-journal-title"
              className="font-heading text-[clamp(2.2rem,4.8vw,3.8rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[var(--text)]"
            >
              {j.title}
            </h2>
            <p className="mt-5 text-[1.05rem] leading-[1.7] text-[var(--muted)]">{j.lead}</p>
          </div>
          <a href={energHref(locale, ENERG_PATHS.journal)} className="btn-primary min-h-11 shrink-0 px-6 text-base">
            {j.backToJournal}
          </a>
        </div>
        <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {articles.map((a, i) => (
            <Reveal as="li" key={a.slug} delay={i * 0.08}>
              <a
                href={energHref(locale, ENERG_PATHS.article(a.slug))}
                className="group block rounded-[16px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-strong)]"
              >
                <div className="energ-zoom lift relative aspect-[4/3] overflow-hidden rounded-[22px] bg-[var(--surface)]">
                  <Image src={wideVersion(a.meta.image)} alt={a.imageAlt} fill sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 300px" className="object-cover" />
                </div>
                <p className="mt-4 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-[var(--brand-strong)]">
                  {a.kicker}
                </p>
                <h3 className="mt-2 font-heading text-[1.12rem] font-semibold leading-snug text-[var(--text)] group-hover:underline group-hover:underline-offset-4">
                  {a.title}
                </h3>
                <p className="mt-2 text-[0.85rem] text-[var(--muted)]">
                  {a.meta.minutes} {j.minutes}
                </p>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
