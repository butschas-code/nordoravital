import { Aurora } from "@/components/motion/ambient";
import { ParallaxImage } from "@/components/motion/living";
import { ENERG_SCENES } from "@/lib/energ-plus/scenes";
import { LineReveal, Reveal } from "@/components/motion/reveal";
import { ENERG_PATHS, energHref, getEnergCopy } from "@/lib/energ-plus";
import { ENERG_PRODUCT_IDS, ENERG_PRODUCTS } from "@/lib/energ-plus/catalog";
import { formatEur, formatMyr, myrToEur, type MyrEurRate } from "@/lib/energ-plus/currency";
import type { RootRoutingCopy } from "@/lib/root-routing";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 20 20" fill="none" className={`shrink-0 ${className}`}>
      <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * The homepage is a router: a short promise, then two doors that grow toward the pointer.
 * enerG+ opens into its overview and each product; sanza splits into practice and home.
 */
export function RootDoors({
  copy,
  locale,
  rate,
  proHref,
  homeHref,
}: {
  copy: RootRoutingCopy;
  locale: string;
  rate: MyrEurRate;
  proHref: string;
  homeHref: string;
}) {
  const energ = getEnergCopy(locale);
  const fromMyr = Math.min(...ENERG_PRODUCT_IDS.flatMap((id) => ENERG_PRODUCTS[id].variants.map((v) => v.retailMyr)));
  const energLinks = [
    { href: energHref(locale, ENERG_PATHS.hub), label: energ.nav.overview },
    ...ENERG_PRODUCT_IDS.map((id) => ({ href: energHref(locale, ENERG_PATHS.product(id)), label: energ.products[id].name })),
    { href: energHref(locale, ENERG_PATHS.order), label: energ.nav.order },
  ];

  return (
    <section aria-labelledby="root-doors-title" className="root-doors relative isolate overflow-hidden">
      {/* Living light behind the headline and doors: drifting mint, sky and sunlit green. */}
      <Aurora tone="sunrise" />

      <div className="mx-auto max-w-[1320px] px-4 pb-6 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-16">
          <LineReveal
            as="h1"
            id="root-doors-title"
            lines={copy.titleLines}
            className="font-heading text-[clamp(2.8rem,7vw,6.4rem)] font-bold leading-[0.96] tracking-[-0.04em] text-[var(--text)]"
          />
          <Reveal delay={0.35}>
            <p className="max-w-[38ch] text-[1.08rem] leading-[1.7] text-[var(--muted)] lg:pb-3">{copy.lead}</p>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="flex flex-col gap-3 lg:h-[min(78vh,760px)] lg:flex-row">
          {/* enerG+ door */}
          <Reveal delay={0.2} className="door group/door relative flex flex-col min-h-[680px] overflow-hidden rounded-[28px] bg-[#1b1d1f] lg:min-h-0 lg:flex-[1.25] lg:hover:flex-[1.6]">
            <article aria-labelledby="door-energ" className="flex flex-1 flex-col">
              <ParallaxImage
                src={ENERG_SCENES.coastMorning.src}
                alt=""
                priority
                sizes="(max-width: 1023px) 100vw, 60vw"
                distance={90}
                className="absolute inset-0"
                imgClassName="door-img object-cover object-[28%_center]"
              />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,19,20,0.05)_0%,rgba(18,19,20,0.6)_32%,rgba(18,19,20,0.94)_100%)] lg:bg-[linear-gradient(180deg,rgba(18,19,20,0)_30%,rgba(18,19,20,0.55)_62%,rgba(18,19,20,0.9)_100%)]" />
              <div className="relative flex flex-1 flex-col justify-end p-6 text-white sm:p-10">
                <h2 id="door-energ" className="font-heading text-[clamp(3rem,6vw,5.2rem)] font-bold leading-none tracking-[-0.035em]">
                  enerG<span className="text-[#c9dccb]">+</span>
                </h2>
                <p className="mt-4 max-w-[30ch] text-[1.15rem] leading-[1.5] text-white/90 sm:text-[1.28rem]">{copy.energ.tagline}</p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <a
                    href={energHref(locale, ENERG_PATHS.hub)}
                    className={`btn-live btn-live--light group/cta inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-[1rem] font-semibold text-[#121314] ${focus}`}
                  >
                    {copy.energ.cta}
                    <Arrow className="transition-transform duration-300 group-hover/cta:translate-x-1" />
                  </a>
                  <p className="text-[0.95rem] text-white/80 first-letter:uppercase">
                    {copy.energ.fromLabel}{" "}
                    <strong className="font-semibold text-white">{formatEur(myrToEur(fromMyr, rate), locale)}</strong>{" "}
                    <span className="text-white/65">({formatMyr(fromMyr, locale)})</span>
                  </p>
                </div>
                <nav aria-label={energ.nav.label} className="mt-7 border-t border-white/20 pt-5">
                  <ul className="flex flex-wrap gap-x-1 gap-y-1">
                    {energLinks.map((l) => (
                      <li key={l.href}>
                        <a
                          href={l.href}
                          className={`inline-flex min-h-11 items-center rounded-full px-3.5 text-[0.95rem] font-medium text-white/85 transition-colors duration-200 hover:bg-white/14 hover:text-white ${focus}`}
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </article>
          </Reveal>

          {/* sanza door */}
          <Reveal delay={0.32} className="door group/door relative flex flex-col min-h-[600px] overflow-hidden rounded-[28px] bg-[var(--brand-deep)] lg:min-h-0 lg:flex-1 lg:hover:flex-[1.45]">
            <article aria-labelledby="door-sanza" className="flex flex-1 flex-col">
              <ParallaxImage
                src="/images/professionals-hero.jpg"
                alt=""
                sizes="(max-width: 1023px) 100vw, 45vw"
                distance={90}
                className="absolute inset-0"
                imgClassName="door-img object-cover object-[58%_center]"
              />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,61,52,0.05)_0%,rgba(14,61,52,0.65)_32%,rgba(10,44,37,0.95)_100%)] lg:bg-[linear-gradient(180deg,rgba(14,61,52,0)_28%,rgba(14,61,52,0.6)_60%,rgba(10,44,37,0.94)_100%)]" />
              <div className="relative flex flex-1 flex-col justify-end p-6 text-white sm:p-10">
                <h2 id="door-sanza" className="font-heading text-[clamp(3rem,6vw,5.2rem)] font-bold leading-none tracking-[-0.035em]">
                  sanza
                </h2>
                <p className="mt-4 max-w-[30ch] text-[1.15rem] leading-[1.5] text-white/90 sm:text-[1.28rem]">{copy.sanza.tagline}</p>
                <ul className="mt-7 grid gap-2">
                  {[
                    { href: proHref, title: copy.sanza.pro, note: copy.sanza.proNote },
                    { href: homeHref, title: copy.sanza.home, note: copy.sanza.homeNote },
                  ].map((r) => (
                    <li key={r.href}>
                      <a
                        href={r.href}
                        className={`group/row flex min-h-16 items-center justify-between gap-4 rounded-[16px] border border-white/22 px-5 py-3 transition-[background-color,border-color] duration-300 hover:border-white/60 hover:bg-white/10 ${focus}`}
                      >
                        <span>
                          <span className="block font-heading text-[1.15rem] font-semibold">{r.title}</span>
                          <span className="block text-[0.9rem] text-white/72">{r.note}</span>
                        </span>
                        <Arrow className="transition-transform duration-300 group-hover/row:translate-x-1" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Three short promises on deep green, plus the ECentra disclosure. Carries the #about anchor. */
export function RootPromises({
  copy,
  id,
  disclosure,
}: {
  copy: RootRoutingCopy;
  id: string;
  disclosure: string;
}) {
  return (
    <section id={id} aria-label={copy.promises[0]?.title} className="grain band-deep relative isolate scroll-mt-24 overflow-hidden text-white">
      <Aurora tone="deep" />
      <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <ul className="grid gap-8 md:grid-cols-3 md:gap-12">
          {copy.promises.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08}>
              <span aria-hidden className="mb-4 block h-1.5 w-12 rounded-full bg-[linear-gradient(90deg,#46624f,#9fb5a2)]" />
              <h2 className="font-heading text-[1.4rem] font-semibold">{p.title}</h2>
              <p className="mt-2 max-w-[34ch] text-[1.02rem] leading-[1.6] text-white/85">{p.body}</p>
            </Reveal>
          ))}
        </ul>
        <p className="mt-10 border-t border-white/15 pt-6 text-[0.86rem] leading-relaxed text-white/75">{disclosure}</p>
      </div>
    </section>
  );
}
