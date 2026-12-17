"use client";

import { useEffect, useSyncExternalStore } from "react";

/**
 * cm / inch switch for the enerG+ size charts. The choice lives on <html data-energ-unit>,
 * so every chart on the page follows it through Tailwind in-data variants and it is remembered
 * between visits. US visitors start in inches.
 */
type Unit = "cm" | "in";
const KEY = "energ-unit";
const listeners = new Set<() => void>();

function read(): Unit {
  return document.documentElement.dataset.energUnit === "in" ? "in" : "cm";
}

function write(unit: Unit) {
  document.documentElement.dataset.energUnit = unit;
  try {
    localStorage.setItem(KEY, unit);
  } catch {
    // Private mode: the switch still works for this page view.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function initialUnit(): Unit {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "cm" || saved === "in") return saved;
  } catch {
    // Fall through to the locale guess.
  }
  return navigator.language === "en-US" ? "in" : "cm";
}

export function SizeUnitToggle({ copy }: { copy: { label: string; cm: string; inch: string } }) {
  const unit = useSyncExternalStore(subscribe, read, () => "cm" as Unit);
  useEffect(() => {
    if (!document.documentElement.dataset.energUnit) write(initialUnit());
  }, []);
  const options: { value: Unit; label: string }[] = [
    { value: "cm", label: copy.cm },
    { value: "in", label: copy.inch },
  ];
  return (
    <div role="group" aria-label={copy.label} className="inline-flex rounded-full border border-[var(--e-line)] bg-white p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={unit === o.value}
          onClick={() => write(o.value)}
          className={`min-h-9 rounded-full px-4 text-[0.85rem] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--e-celadon-deep)] ${
            unit === o.value ? "bg-[var(--e-ink)] text-white" : "text-[var(--e-muted)] hover:text-[var(--e-ink)]"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
