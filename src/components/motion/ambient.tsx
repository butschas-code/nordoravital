/**
 * Server-safe ambient layers: pure CSS, no JavaScript. Animations live in globals.css
 * (`.aurora*`) and stop under prefers-reduced-motion.
 */

export type AuroraTone = "fresh" | "sky" | "sunrise" | "deep";

/** Slowly drifting soft colour fields behind a section. Place inside a `relative isolate` parent. */
export function Aurora({ tone = "fresh", className = "" }: { tone?: AuroraTone; className?: string }) {
  return (
    <div aria-hidden className={`aurora aurora--${tone} ${className}`}>
      <span className="aurora-blob aurora-blob--a" />
      <span className="aurora-blob aurora-blob--b" />
      <span className="aurora-blob aurora-blob--c" />
      <span className="aurora-blob aurora-blob--d" />
    </div>
  );
}
