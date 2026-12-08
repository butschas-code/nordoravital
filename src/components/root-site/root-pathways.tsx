import Image from "next/image";
import { ENERG_PLUS_PRODUCT_IMAGES } from "@/components/root-site/energ-plus-products";
import { IMAGE_PATHS } from "@/lib/public-images";
import { ROOT_ANCHORS } from "@/lib/root-site";
import type { RootHomeCopy, RootProductId } from "@/lib/root-site-content";

function Arrow() {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 20 20" fill="none" className="shrink-0 transition-transform duration-[var(--duration-ui)] ease-[var(--ease-brand)] group-hover:translate-x-1">
      <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const PRODUCT_STRIP: { id: RootProductId; offset: string }[] = [
  { id: "power-pants", offset: "sm:translate-y-6" },
  { id: "power-shirt", offset: "" },
  { id: "power-socks-plus", offset: "sm:translate-y-10" },
];

/**
 * The three paths. enerG+ leads as a full-width evergreen band; the two sanza sites follow as
 * an asymmetric photo pair, so the families stay visibly separate.
 */
export function RootPathways({
  copy,
  proHref,
  homeUseHref,
}: {
  copy: RootHomeCopy["pathways"];
  proHref: string;
  homeUseHref: string;
}) {
  return (
    <section
      id={ROOT_ANCHORS.pathways}
      aria-labelledby="root-pathways-title"
      className="bg-[var(--bg)] px-4 pb-20 pt-4 sm:px-6 lg:px-8 lg:pb-28"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-10 grid gap-4 lg:mb-14 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
          <h2
            id="root-pathways-title"
            className="max-w-[18ch] font-heading text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.08] text-[var(--text)]"
          >
            {copy.title}
          </h2>
          <p className="max-w-[52ch] text-[1.05rem] leading-[1.7] text-[var(--muted)]">{copy.intro}</p>
        </div>

        {/* enerG+ */}
        <article
          aria-labelledby="root-path-energ"
          className="grid overflow-hidden rounded-[28px] bg-[var(--brand-deep)] text-white lg:grid-cols-[0.95fr_1.05fr]"
        >
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
            <p className="text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-white/72">{copy.energ.label}</p>
            <h3 id="root-path-energ" className="mt-3 font-heading text-[clamp(2.2rem,4.6vw,3.4rem)] font-bold leading-none">
              {copy.energ.title}
            </h3>
            <p className="mt-5 max-w-[34ch] text-[1.15rem] leading-[1.6] text-white/92">{copy.energ.body}</p>
            <p className="mt-3 max-w-[44ch] text-[0.98rem] leading-[1.65] text-white/72">{copy.energ.detail}</p>
            <a
              href={`#${ROOT_ANCHORS.energPlus}`}
              className="group mt-8 inline-flex min-h-12 w-fit items-center gap-2 rounded-[10px] bg-[var(--bg)] px-6 text-base font-semibold text-[var(--brand-deep)] transition-[background-color] duration-[var(--duration-ui)] ease-[var(--ease-brand)] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
            >
              <span>{copy.energ.cta}</span>
              <Arrow />
            </a>
          </div>
          <div className="grid grid-cols-3 items-start gap-3 px-5 pb-12 sm:gap-4 sm:px-10 sm:pb-16 lg:px-10 lg:py-14">
            {PRODUCT_STRIP.map(({ id, offset }) => {
              const image = ENERG_PLUS_PRODUCT_IMAGES[id];
              return (
                <div key={id} className={`relative aspect-[3/4] overflow-hidden rounded-[16px] bg-[var(--bg)] ${offset}`}>
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="(max-width: 1023px) 30vw, 190px"
                    className="object-contain p-3 mix-blend-multiply sm:p-4"
                  />
                </div>
              );
            })}
          </div>
        </article>

        {/* sanza */}
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <article aria-labelledby="root-path-pro" className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-[var(--panel-deep)]">
              <Image
                src={IMAGE_PATHS.root.pathwayPro}
                alt={copy.pro.imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 700px"
                className="object-cover"
              />
            </div>
            <div className="mt-6 max-w-[34rem]">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--brand-secondary-ink)]">
                {copy.pro.label}
              </p>
              <h3 id="root-path-pro" className="mt-2 font-heading text-[1.75rem] font-bold leading-tight text-[var(--text)]">
                {copy.pro.title}
              </h3>
              <p className="mt-3 text-[1.05rem] leading-[1.65] text-[var(--muted)]">{copy.pro.body}</p>
              <a
                href={proHref}
                className="group mt-5 inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-[var(--brand-secondary-ink)] px-5 text-base font-semibold text-white transition-[background-color] duration-[var(--duration-ui)] ease-[var(--ease-brand)] hover:bg-[color-mix(in_srgb,var(--brand-secondary-ink)_82%,#1E2A22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--brand-secondary-ink)]"
              >
                <span>{copy.pro.cta}</span>
                <Arrow />
              </a>
            </div>
          </article>

          <article aria-labelledby="root-path-home" className="lg:col-span-5 lg:mt-24">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[var(--panel-deep)]">
              <Image
                src={IMAGE_PATHS.root.pathwayHome}
                alt={copy.home.imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 500px"
                className="object-cover object-[42%_center]"
              />
            </div>
            <div className="mt-6 max-w-[30rem]">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--brand-strong)]">
                {copy.home.label}
              </p>
              <h3 id="root-path-home" className="mt-2 font-heading text-[1.75rem] font-bold leading-tight text-[var(--text)]">
                {copy.home.title}
              </h3>
              <p className="mt-3 text-[1.05rem] leading-[1.65] text-[var(--muted)]">{copy.home.body}</p>
              <a
                href={homeUseHref}
                className="group mt-5 inline-flex min-h-11 items-center gap-2 rounded-[10px] border-[1.5px] border-[var(--brand-strong)] px-5 text-base font-semibold text-[var(--brand-strong)] transition-[background-color,color] duration-[var(--duration-ui)] ease-[var(--ease-brand)] hover:bg-[var(--brand-strong)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--brand-strong)]"
              >
                <span>{copy.home.cta}</span>
                <Arrow />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
