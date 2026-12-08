import Image from "next/image";
import { ENERG_PLUS_PRODUCT_IMAGES } from "@/components/root-site/energ-plus-products";
import { IMAGE_PATHS } from "@/lib/public-images";
import { ROOT_ANCHORS } from "@/lib/root-site";
import type { RootHomeCopy } from "@/lib/root-site-content";

/**
 * Opening of the umbrella homepage: Nordora Vital as the parent brand, with one sanza
 * scene and one enerG+ product held side by side (never merged into one image).
 */
export function RootHero({ copy }: { copy: RootHomeCopy["hero"] }) {
  const socks = ENERG_PLUS_PRODUCT_IMAGES["power-socks-plus"];

  return (
    <section aria-labelledby="root-hero-title" className="relative overflow-hidden bg-[var(--bg)]">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="max-w-[46rem]">
          <h1
            id="root-hero-title"
            className="font-heading text-[clamp(2.1rem,5vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.01em] text-[var(--text)] text-balance"
          >
            {copy.title}
          </h1>
          <p className="mt-6 max-w-[60ch] text-[1.06rem] leading-[1.7] text-[var(--muted)] sm:text-[1.14rem]">
            {copy.body}
          </p>
          <div className="mt-9 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
            <a href={`#${ROOT_ANCHORS.energPlus}`} className="btn-primary min-h-12 px-7 text-base">
              <span>{copy.ctaEnerg}</span>
            </a>
            <a
              href={`#${ROOT_ANCHORS.pathways}`}
              className="inline-flex min-h-12 items-center justify-center rounded-[10px] border-[1.5px] border-[var(--brand-deep)]/70 px-7 text-base font-semibold text-[var(--brand-deep)] transition-[background-color,border-color] duration-[var(--duration-ui)] ease-[var(--ease-brand)] hover:border-[var(--brand-deep)] hover:bg-[var(--panel)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--brand-strong)]"
            >
              <span>{copy.ctaSanza}</span>
            </a>
          </div>
        </div>

        <div className="relative mx-auto aspect-[6/5] w-full max-w-[36rem] lg:aspect-[1/1] lg:max-w-none">
          <figure className="absolute right-0 top-0 h-[80%] w-[82%] overflow-hidden rounded-[28px] bg-[var(--panel-deep)] shadow-[var(--shadow-raised)]">
            <Image
              src={IMAGE_PATHS.root.heroSanza}
              alt={copy.sanzaImageAlt}
              fill
              priority
              sizes="(max-width: 1023px) 84vw, 500px"
              className="object-cover object-[38%_center]"
            />
            <figcaption className="absolute bottom-4 right-4 rounded-[6px] bg-[var(--brand-deep)]/88 px-3 py-1.5 text-[0.8rem] font-semibold text-white">
              {copy.sanzaCaption}
            </figcaption>
          </figure>
          <figure className="absolute bottom-0 left-0 z-10 flex h-[70%] w-[44%] flex-col overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-raised)]">
            <div className="relative flex-1">
              <Image
                src={socks.src}
                alt=""
                fill
                sizes="(max-width: 1023px) 45vw, 280px"
                className="object-contain p-5 mix-blend-multiply"
              />
            </div>
            <figcaption className="border-t border-[var(--border)] px-4 py-3 text-[0.82rem] font-semibold text-[var(--text)] sm:text-[0.9rem]">
              {copy.energCaption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
