import { Aurora } from "@/components/motion/ambient";
import { ParallaxImage } from "@/components/motion/living";
import { LineReveal } from "@/components/motion/reveal";

/**
 * Full-bleed, image-led hero for every enerG+ and journal page. It runs to the very top of the
 * viewport, under the transparent header; the photograph drifts with the scroll, the headline
 * rises line by line (CSS only) and scrims keep the white text at AA contrast.
 */
export function EnergHero({
  id,
  image,
  imageAlt,
  imagePosition = "object-center",
  eyebrow,
  titleLines,
  lead,
  children,
  below,
  size = "tall",
  titleClassName,
}: {
  id: string;
  image: string;
  imageAlt: string;
  /** Tailwind object-position class for the photograph. */
  imagePosition?: string;
  eyebrow?: string;
  titleLines: string[];
  lead?: string;
  /** Calls to action under the lead. */
  children?: React.ReactNode;
  /** Optional strip at the very bottom of the hero (e.g. product links). */
  below?: React.ReactNode;
  /** compact: a short hero for task pages (the order form), so the form starts near the top. */
  size?: "full" | "tall" | "compact";
  titleClassName?: string;
}) {
  return (
    <section aria-labelledby={id} className="grain relative isolate overflow-hidden bg-[#17261f] text-white">
      <ParallaxImage
        mode="hero"
        src={image}
        alt={imageAlt}
        priority
        sizes="(max-width: 1023px) 300vw, 100vw"
        distance={160}
        className="absolute inset-0 -z-30"
        imgClassName={`object-cover ${imagePosition}`}
      />
      <div aria-hidden className="hero-scrim absolute inset-0 -z-20" />
      <div aria-hidden className="hero-light absolute inset-0 -z-10" />
      <div
        className={`mx-auto flex max-w-[1320px] flex-col justify-end px-5 sm:px-8 lg:px-10 ${
          size === "compact" ? "pb-8 pt-28 sm:pb-10" : "pb-12 pt-36 sm:pb-16"
        } ${
          size === "full" ? "min-h-[100svh]" : size === "compact" ? "min-h-[min(46svh,460px)]" : "min-h-[min(86svh,860px)]"
        }`}
      >
        {eyebrow ? (
          <p className="rise-in mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-[#17261f]/40 px-3.5 py-1.5 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-white" style={{ "--d": "0s" } as React.CSSProperties}>
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#c9dccb]" />
            {eyebrow}
          </p>
        ) : null}
        <LineReveal
          as="h1"
          id={id}
          lines={titleLines}
          className={
            titleClassName ??
            "max-w-[18ch] font-heading text-[clamp(2.6rem,6.6vw,5.8rem)] font-bold leading-[0.98] tracking-[-0.035em] [text-wrap:balance]"
          }
        />
        {lead ? (
          <p className="rise-in mt-7 max-w-[48ch] text-[1.1rem] leading-[1.7] text-white/88 sm:text-[1.2rem]" style={{ "--d": "0.05s" } as React.CSSProperties}>
            {lead}
          </p>
        ) : null}
        {children ? (
          <div className="rise-in mt-9 flex flex-wrap items-center gap-x-6 gap-y-4" style={{ "--d": "0.1s" } as React.CSSProperties}>
            {children}
          </div>
        ) : null}
        {below ? (
          <div className="rise-in mt-12" style={{ "--d": "0.2s" } as React.CSSProperties}>
            {below}
          </div>
        ) : null}
      </div>
    </section>
  );
}

/**
 * A full-bleed photograph between sections with one emotional line over it.
 * The image drifts against the scroll; the line reveals as it enters.
 */
export function ParallaxBand({
  image,
  alt = "",
  line,
  imagePosition = "object-center",
  align = "left",
}: {
  image: string;
  alt?: string;
  line?: string;
  imagePosition?: string;
  align?: "left" | "right";
}) {
  return (
    <div className="relative isolate overflow-hidden">
      <ParallaxImage
        src={image}
        alt={alt}
        sizes="(max-width: 1023px) 300vw, 100vw"
        distance={180}
        className="absolute inset-0 -z-20"
        imgClassName={`object-cover ${imagePosition}`}
      />
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 ${
          align === "left"
            ? "bg-[linear-gradient(90deg,rgba(14,26,20,0.7)_0%,rgba(14,26,20,0.25)_55%,rgba(14,26,20,0)_100%)]"
            : "bg-[linear-gradient(270deg,rgba(14,26,20,0.7)_0%,rgba(14,26,20,0.25)_55%,rgba(14,26,20,0)_100%)]"
        }`}
      />
      <div className="mx-auto flex min-h-[46svh] max-w-[1320px] items-end px-5 py-12 sm:px-8 lg:min-h-[60svh] lg:px-10">
        {line ? (
          <LineReveal
            as="p"
            onView
            lines={[line]}
            className={`max-w-[18ch] font-heading text-[clamp(2rem,5vw,4.4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white ${
              align === "right" ? "ml-auto text-right" : ""
            }`}
          />
        ) : null}
      </div>
    </div>
  );
}

/** A section with a living colour wash and drifting aurora behind it. */
export function LivingSection({
  children,
  tone = "fresh",
  className = "",
  wash = "band-wash",
  ...rest
}: {
  children: React.ReactNode;
  tone?: "fresh" | "sky" | "sunrise" | "deep";
  className?: string;
  wash?: string;
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <section {...rest} className={`relative isolate overflow-hidden ${wash} ${className}`}>
      <Aurora tone={tone} />
      {children}
    </section>
  );
}
