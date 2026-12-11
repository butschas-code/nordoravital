"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * A photograph that drifts and slowly un-zooms with the scroll. `mode="hero"` tracks the
 * hero leaving the top of the viewport; `mode="band"` tracks a band passing through it.
 * Transform only; reduced motion gets the still image.
 */
export function ParallaxImage({
  src,
  alt,
  sizes = "100vw",
  priority = false,
  className = "",
  imgClassName = "object-cover",
  mode = "band",
  distance = 140,
  zoom = 1,
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  mode?: "hero" | "band";
  distance?: number;
  /** 0 keeps the whole photo visible (only a gentle drift); 1 is the full parallax zoom. */
  zoom?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: mode === "hero" ? ["start start", "end start"] : ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], mode === "hero" ? [0, distance] : [-distance / 2, distance / 2]);
  const scale = useTransform(scrollYProgress, [0, 1], mode === "hero" ? [1 + 0.02 * zoom, 1 + 0.12 * zoom] : [1.04 + 0.14 * zoom, 1.04 + 0.02 * zoom]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        className="relative h-full w-full will-change-transform"
        style={reduce ? { scale: 1.02 } : { y, scale }}
      >
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} quality={90} className={imgClassName} />
      </motion.div>
    </div>
  );
}

/**
 * Counts up to `value` when scrolled into view. The server renders the final number, so the
 * figure is correct without JavaScript and for screen readers.
 */
export function CountUp({ value, suffix = "", className }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);
  const armed = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || document.hidden) return;
    if (el.getBoundingClientRect().top > window.innerHeight * 0.9) {
      armed.current = true;
      setShown(0);
    }
  }, [reduce]);

  useEffect(() => {
    if (!inView || !armed.current) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`} aria-label={`${value}${suffix}`}>
      <span aria-hidden>
        {shown}
        {suffix}
      </span>
    </span>
  );
}

/** Pulls its child gently toward the pointer (fine pointers only). */
export function Magnetic({ children, strength = 0.25, className }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      className={`inline-flex ${className ?? ""}`}
      style={reduce ? undefined : { x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.span>
  );
}

/** A vertical line that draws itself as its parent scrolls past: the spine of a timeline. */
export function ScrollLine({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  return (
    <div ref={ref} aria-hidden className={`overflow-hidden rounded-full bg-[var(--e-line)] ${className}`}>
      <motion.div
        className="h-full w-full origin-top rounded-full bg-[linear-gradient(180deg,#46624f,#9fb5a2)]"
        style={reduce ? undefined : { scaleY: scrollYProgress }}
      />
    </div>
  );
}
