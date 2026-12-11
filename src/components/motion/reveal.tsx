"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

/** Exponential ease-out: fast start, long soft landing. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/* One shared IntersectionObserver for every reveal on the page. */
let observer: IntersectionObserver | null = null;
function getObserver() {
  if (observer || typeof IntersectionObserver === "undefined") return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.rv = "in";
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px 15% 0px", threshold: 0 },
  );
  return observer;
}

/* While scrolling, mark <html> so CSS can pause hover effects (see .is-scrolling in globals.css). */
let calmArmed = false;
function armScrollCalm() {
  if (calmArmed || typeof window === "undefined") return;
  calmArmed = true;
  let timer = 0;
  const root = document.documentElement;
  window.addEventListener(
    "scroll",
    () => {
      if (!timer) root.classList.add("is-scrolling");
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        root.classList.remove("is-scrolling");
        timer = 0;
      }, 160);
    },
    { passive: true },
  );
}

/**
 * Arms a scroll reveal on an element that is still below the fold. Server HTML is always
 * fully visible: nothing is hidden unless JavaScript runs, motion is allowed, the tab is
 * visible and the element has not been seen yet. Elements already on screen never flash.
 */
function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    armScrollCalm();
    const el = ref.current;
    const io = getObserver();
    if (!el || !io) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.hidden) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.dataset.rv = "wait";
    io.observe(el);
    return () => io.unobserve(el);
  }, []);
  return ref;
}

/** Fades and lifts content in as it enters the viewport. Content stays visible without JavaScript. */
export function Reveal({
  children,
  delay = 0,
  y = 16,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "p";
}) {
  const ref = useScrollReveal<HTMLElement>();
  const Tag = as as "div";
  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`rv ${className ?? ""}`}
      style={{ "--rv-d": `${(delay * 0.6).toFixed(2)}s`, "--rv-y": `${y}px` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}

/**
 * Headline whose lines rise out of a mask one after another. On mount it uses a CSS
 * animation (no JavaScript needed, so the text is never stuck hidden); with `onView`
 * it waits until the heading scrolls into view.
 */
export function LineReveal({
  lines,
  as = "h2",
  id,
  className,
  onView = false,
}: {
  lines: string[];
  as?: "h1" | "h2" | "p";
  id?: string;
  className?: string;
  onView?: boolean;
}) {
  const ref = useScrollReveal<HTMLElement>();
  const Tag = as as "h2";
  const content = lines.map((line, i) => (
    <span key={line} className={onView ? "lr" : "rise-line"} style={{ "--i": i } as React.CSSProperties}>
      <span>{line}</span>{" "}
    </span>
  ));
  if (!onView) {
    return (
      <Tag id={id} className={className}>
        {content}
      </Tag>
    );
  }
  return (
    <Tag ref={ref as React.RefObject<HTMLHeadingElement>} id={id} className={className} data-rv-lines="">
      {content}
    </Tag>
  );
}

/** Moves its child slower than the page scroll for a sense of depth. */
export function Parallax({
  children,
  distance = 80,
  className,
}: {
  children: React.ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-distance / 2, distance / 2]);
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div className="h-full w-full scale-[1.12]" style={reduce ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
  );
}
