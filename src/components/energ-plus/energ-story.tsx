"use client";

import { ParallaxImage } from "@/components/motion/living";
import { wideVersion } from "@/lib/energ-plus/scenes";
import { Reveal } from "@/components/motion/reveal";

type StoryImage = { src: string; alt: string };

/**
 * The terahertz patch as a mark: a thin, soft, matte patch bonded flat onto the fabric, with
 * faint concentric rings and slow pulses of light radiating out. No metal, no bevel.
 * Purely decorative; the real patch is shown in photographs elsewhere.
 */
export function DiscMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 200" className={className}>
      <defs>
        <radialGradient id="patch-matte" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#eef5f0" />
          <stop offset="70%" stopColor="#dbe8e0" />
          <stop offset="100%" stopColor="#cddfd4" />
        </radialGradient>
      </defs>
      {[0, 2, 4].map((delay) => (
        <circle
          key={delay}
          className="energ-disc-ring"
          style={{ animationDelay: `${delay}s` }}
          cx="100"
          cy="100"
          r="58"
          fill="none"
          stroke="#8fd3b2"
          strokeWidth="1.2"
        />
      ))}
      <g className="patch-breathe">
        {/* Fabric it is bonded to: a faint flat halo, no drop shadow. */}
        <circle cx="100" cy="100" r="46" fill="#bfe3cf" fillOpacity="0.22" />
        <circle cx="100" cy="100" r="40" fill="url(#patch-matte)" />
        <circle cx="100" cy="100" r="37.5" fill="none" stroke="#8fae9a" strokeOpacity="0.55" strokeWidth="0.7" strokeDasharray="1.6 2.2" />
        {[30, 23, 16, 9].map((r) => (
          <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#6f9a82" strokeOpacity="0.32" strokeWidth="0.7" />
        ))}
        <text x="100" y="103.5" textAnchor="middle" fontSize="9.5" fontWeight="600" letterSpacing="0.5" fill="#46624f" fontFamily="inherit">
          THz
        </text>
      </g>
    </svg>
  );
}

export type StoryPointData = {
  title: string;
  body: string;
  /** Anchor id for in-page links (technology sections). */
  id?: string;
  /** Short bold answer shown above the body. */
  answer?: string;
  /** Extra paragraphs after `body`. */
  more?: string[];
  /** Small label above the title, e.g. the product a routine uses. */
  kicker?: string;
  /** Call to action after the text, e.g. to the product that delivers this benefit. */
  cta?: { label: string; href: string };
};

/**
 * Story in image + text pairs, alternating sides. Each photograph drifts with the scroll and
 * the text sits vertically centred beside it, so there are no long empty sticky runs.
 */
export function FabricStory({
  points,
  images,
  headingLevel = "h3",
  overlay,
}: {
  points: StoryPointData[];
  images: StoryImage[];
  headingLevel?: "h2" | "h3";
  /** Index of the point that shows the terahertz patch mark over its image. */
  overlay?: number;
}) {
  const H = headingLevel;
  return (
    <ol className="space-y-10 sm:space-y-14">
      {points.map((point, i) => {
        const image = images[i % images.length];
        const flip = i % 2 === 1;
        return (
          <li key={point.title} id={point.id} className="scroll-mt-24">
            <Reveal className="grid items-center gap-6 md:grid-cols-2 md:gap-12 lg:gap-16">
              <div className={`relative ${flip ? "md:order-2" : ""}`}>
                <ParallaxImage
                  src={wideVersion(image.src)}
                  alt={image.alt}
                  sizes="(max-width: 767px) 125vw, 760px"
                  distance={80}
                  className="energ-zoom relative aspect-[5/4] rounded-[28px] bg-[var(--e-soft)] shadow-[0_40px_80px_-50px_rgba(23,38,31,0.55)]"
                />
                <div aria-hidden className="hero-light pointer-events-none absolute inset-0 rounded-[28px]" />
                {overlay === i ? (
                  <div className="absolute -bottom-5 right-5 w-24 rounded-full bg-white/80 p-1.5 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.4)] backdrop-blur-md sm:w-28">
                    <DiscMark className="w-full" />
                  </div>
                ) : null}
              </div>
              <div className={flip ? "md:order-1" : ""}>
                <span aria-hidden className="block h-1.5 w-14 rounded-full bg-[linear-gradient(90deg,#46624f,#9fb5a2)]" />
                {point.kicker ? <p className="energ-eyebrow mt-4">{point.kicker}</p> : null}
                <H
                  id={point.id ? `${point.id}-h` : undefined}
                  className="mt-3 font-heading text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[var(--e-ink)]"
                >
                  {point.title}
                </H>
                {point.answer ? (
                  <p className="mt-4 text-[1.18rem] font-medium leading-[1.6] text-[var(--e-ink)]">{point.answer}</p>
                ) : null}
                <div className="energ-prose mt-4 text-[1.1rem] leading-[1.75] text-[var(--e-graphite)]">
                  <p>{point.body}</p>
                  {point.more?.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {point.cta ? (
                  <a
                    href={point.cta.href}
                    className="btn-live mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--e-celadon-deep)]"
                  >
                    {point.cta.label}
                    <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                ) : null}
              </div>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
