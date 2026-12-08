import Image from "next/image";
import { ENERG_PLUS_PRODUCT_IMAGES } from "@/components/root-site/energ-plus-products";
import { RootEnquiryLink } from "@/components/root-site/root-enquiry-link";
import { ROOT_ANCHORS } from "@/lib/root-site";
import { POWER_PANTS_SIZE_GUIDE, type RootHomeCopy } from "@/lib/root-site-content";

/**
 * Featured enerG+ products. Facts come from ECentra's product pages; no European price is
 * verified yet, so each product offers an availability enquiry instead of a price.
 */
export function RootEnergRange({ copy }: { copy: RootHomeCopy["range"] }) {
  const contactHref = `#${ROOT_ANCHORS.contact}`;

  return (
    <section
      id={ROOT_ANCHORS.energPlus}
      aria-labelledby="root-range-title"
      className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-5 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
          <h2
            id="root-range-title"
            className="font-heading text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.08] text-[var(--text)]"
          >
            {copy.title}
          </h2>
          <p className="max-w-[56ch] text-[1.05rem] leading-[1.7] text-[var(--muted)]">{copy.intro}</p>
        </div>

        <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {copy.products.map((product) => {
            const image = ENERG_PLUS_PRODUCT_IMAGES[product.id];
            return (
              <li key={product.id}>
                <article aria-labelledby={`root-product-${product.id}`} className="flex h-full flex-col">
                  <div className="relative aspect-square overflow-hidden rounded-[16px] bg-[var(--bg)]">
                    <Image
                      src={image.src}
                      alt={product.imageAlt}
                      fill
                      sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 380px"
                      className="object-contain p-8 mix-blend-multiply sm:p-10"
                    />
                  </div>
                  <h3
                    id={`root-product-${product.id}`}
                    className="mt-6 font-heading text-[1.45rem] font-bold leading-tight text-[var(--text)]"
                  >
                    <span className="block text-[0.9rem] font-semibold tracking-normal text-[var(--brand-strong)]">
                      enerG+
                    </span>{" "}
                    {product.name}
                  </h3>
                  <p className="mt-3 text-[1rem] leading-[1.65] text-[var(--muted)]">{product.description}</p>

                  <dl className="mt-5 divide-y divide-[var(--border)] border-y border-[var(--border)] text-[0.95rem]">
                    <div className="grid grid-cols-[6.5rem_1fr] gap-3 py-2.5">
                      <dt className="font-medium text-[var(--muted)]">{copy.compositionLabel}</dt>
                      <dd className="text-[var(--text)]">{product.composition}</dd>
                    </div>
                    {product.colours ? (
                      <div className="grid grid-cols-[6.5rem_1fr] gap-3 py-2.5">
                        <dt className="font-medium text-[var(--muted)]">{copy.coloursLabel}</dt>
                        <dd className="text-[var(--text)]">{product.colours}</dd>
                      </div>
                    ) : null}
                    <div className="grid grid-cols-[6.5rem_1fr] gap-3 py-2.5">
                      <dt className="font-medium text-[var(--muted)]">{copy.sizesLabel}</dt>
                      <dd className="text-[var(--text)]">{product.sizes}</dd>
                    </div>
                    <div className="grid grid-cols-[6.5rem_1fr] gap-3 py-2.5">
                      <dt className="font-medium text-[var(--muted)]">{copy.priceLabel}</dt>
                      <dd className="font-medium text-[var(--text)]">{copy.priceValue}</dd>
                    </div>
                  </dl>

                  {product.id === "power-pants" ? (
                    <details className="group mt-4 rounded-[10px] border border-[var(--border)] bg-[var(--bg)]">
                      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-[10px] px-4 text-[0.95rem] font-semibold text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-strong)] [&::-webkit-details-marker]:hidden">
                        {copy.sizeGuideSummary}
                        <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-[var(--muted)] transition-transform duration-[var(--duration-ui)] group-open:rotate-180">
                          <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </summary>
                      <table className="mx-4 mb-4 w-[calc(100%-2rem)] text-left text-[0.92rem]">
                        <thead>
                          <tr className="border-b border-[var(--border)] text-[var(--muted)]">
                            <th scope="col" className="py-2 font-medium">{copy.sizeGuideSizeHeader}</th>
                            <th scope="col" className="py-2 font-medium">{copy.sizeGuideHipHeader}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {POWER_PANTS_SIZE_GUIDE.map(([size, hip]) => (
                            <tr key={size} className="border-b border-[var(--border)] last:border-0">
                              <th scope="row" className="py-1.5 font-medium text-[var(--text)]">{size}</th>
                              <td className="py-1.5 tabular-nums text-[var(--text)]">{hip}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </details>
                  ) : null}

                  <div className="mt-auto pt-6">
                    <RootEnquiryLink
                      href={contactHref}
                      topic="energ"
                      product={product.name}
                      className="btn-primary min-h-11 w-full px-6 text-base sm:w-auto"
                    >
                      {copy.cta}
                      <span className="sr-only">: enerG+ {product.name}</span>
                    </RootEnquiryLink>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <p className="mt-14 max-w-[80ch] text-[0.9rem] leading-[1.6] text-[var(--muted)]">{copy.sourceNote}</p>
      </div>
    </section>
  );
}
