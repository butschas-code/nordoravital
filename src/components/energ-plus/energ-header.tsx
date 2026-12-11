"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useDialogFocus } from "@/lib/use-dialog-focus";

export type EnergHeaderLink = { key: string; href: string; label: string; note?: string };

export type EnergHeaderProps = {
  homeHref: string;
  homeLabel: string;
  logoSrc: string;
  hubHref: string;
  navLabel: string;
  links: EnergHeaderLink[];
  active: string;
  order: { href: string; label: string; current: boolean };
  /** Nordora-wide destinations, shown in the mobile menu only (the footer carries them too). */
  nordora: { title: string; links: EnergHeaderLink[] };
  switcherPathname: string;
  labels: { openMenu: string; closeMenu: string; menuTitle: string; language: string };
};

/**
 * The one header of every enerG+ and journal page: Nordora logo, enerG+ sections, language and
 * the order call to action. Transparent over the full-bleed hero, frosted white once scrolled.
 */
export function EnergHeader(props: EnergHeaderProps) {
  const { homeHref, homeLabel, logoSrc, hubHref, navLabel, links, active, order, switcherPathname } = props;
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const light = !solid;
  const focus = `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
    light ? "focus-visible:outline-white" : "focus-visible:outline-[var(--e-celadon-deep)]"
  }`;

  return (
    <header
      data-solid={solid}
      className={`energ-header fixed inset-x-0 top-0 z-[90] ${light ? "text-white" : "text-[var(--e-ink)]"}`}
    >
      <div aria-hidden className="energ-header-fade hero-scrim-top pointer-events-none absolute inset-x-0 top-0 -z-10 h-[150%]" />
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center gap-3 px-4 sm:px-6 lg:gap-5 lg:px-8">
        <a href={homeHref} aria-label={homeLabel} className={`inline-flex min-h-11 shrink-0 items-center rounded-[10px] ${focus}`}>
          <Image
            src={logoSrc}
            unoptimized
            alt=""
            width={1229}
            height={1127}
            priority
            sizes="56px"
            className={`h-[44px] w-auto transition-[filter] duration-500 sm:h-[48px] ${light ? "brightness-0 invert" : ""}`}
          />
        </a>
        <span aria-hidden className={`hidden h-7 w-px sm:block ${light ? "bg-white/35" : "bg-[var(--e-line)]"}`} />
        <a
          href={hubHref}
          className={`shrink-0 rounded-full py-2 font-heading text-[1.12rem] font-bold tracking-tight ${focus}`}
        >
          enerG<span className={light ? "text-[#c9dccb]" : "text-[var(--e-celadon-deep)]"}>+</span>
        </a>

        <nav aria-label={navLabel} className="hidden min-w-0 flex-1 justify-center xl:flex">
          <ul className="flex items-center gap-0.5">
            {links.map((l) => {
              const current = l.key === active;
              return (
                <li key={l.key}>
                  <a
                    href={l.href}
                    aria-current={current ? "page" : undefined}
                    className={`relative inline-flex min-h-11 items-center rounded-full px-3 text-[0.92rem] font-medium transition-colors duration-300 ${
                      light ? "hover:bg-white/14" : "hover:bg-[var(--e-celadon-wash)]"
                    } ${current ? "" : light ? "text-white/88" : "text-[var(--e-graphite)]"} ${focus}`}
                  >
                    {l.label}
                    {current ? (
                      <span
                        aria-hidden
                        className="absolute inset-x-3 bottom-1.5 h-[2px] rounded-full bg-[linear-gradient(90deg,#46624f,#9fb5a2)]"
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 xl:ml-0">
          <div className="hidden lg:block">
            <LanguageSwitcher appearance={light ? "onDark" : "default"} pathnameOverride={switcherPathname} />
          </div>
          <a
            href={order.href}
            aria-current={order.current ? "page" : undefined}
            className={`btn-live ${light ? "btn-live--light text-[var(--e-ink)]" : "text-white"} inline-flex min-h-11 items-center rounded-full px-4 text-[0.9rem] font-semibold sm:px-5 ${focus}`}
          >
            {order.label}
          </a>
          <MenuButton {...props} open={menuOpen} setOpen={setMenuOpen} light={light} focus={focus} />
        </div>
      </div>
    </header>
  );
}

function MenuButton({
  links,
  active,
  order,
  nordora,
  switcherPathname,
  labels,
  open,
  setOpen,
  light,
  focus,
}: EnergHeaderProps & { open: boolean; setOpen: (v: boolean) => void; light: boolean; focus: string }) {
  const panelId = useId();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  useDialogFocus(open, panelRef, triggerRef);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen]);

  const close = () => setOpen(false);
  const ring =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--e-celadon-deep)]";
  const row = `flex min-h-11 w-full items-center rounded-[12px] px-3 py-2.5 text-[1.02rem] font-medium text-[var(--e-ink)] transition-colors hover:bg-[var(--e-celadon-wash)] ${ring}`;

  return (
    <div className="flex items-center xl:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? labels.closeMenu : labels.openMenu}
        onClick={() => setOpen(!open)}
        className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
          light ? "border-white/40 bg-white/10 backdrop-blur-sm hover:bg-white/20" : "border-[var(--e-line)] bg-white hover:bg-[var(--e-celadon-wash)]"
        } ${focus}`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>

      {open && typeof document !== "undefined"
        ? createPortal(
            <div className="energ">
              <button
                type="button"
                tabIndex={-1}
                aria-hidden
                className="drawer-backdrop-enter fixed inset-0 z-[490] bg-[#082721]/45"
                onClick={close}
              />
              <div
                ref={panelRef}
                id={panelId}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="drawer-panel-enter fixed inset-y-0 right-0 z-[500] flex w-[min(100vw,23rem)] flex-col overflow-hidden bg-white shadow-[0_0_60px_rgba(8,39,33,0.25)]"
              >
                <div aria-hidden className="aurora aurora--fresh opacity-60">
                  <span className="aurora-blob aurora-blob--a" />
                  <span className="aurora-blob aurora-blob--b" />
                </div>
                <div className="flex items-center justify-between border-b border-[var(--e-line)] px-4 py-3">
                  <h2 id={titleId} className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--e-muted)]">
                    {labels.menuTitle}
                  </h2>
                  <button
                    type="button"
                    aria-label={labels.closeMenu}
                    onClick={close}
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--e-muted)] hover:bg-[var(--e-celadon-wash)] hover:text-[var(--e-ink)] ${ring}`}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
                <nav aria-label={labels.menuTitle} className="flex-1 overflow-y-auto px-3 py-4">
                  <p className="px-3 pb-1 font-heading text-[1.05rem] font-bold text-[var(--e-ink)]">
                    enerG<span className="text-[var(--e-celadon-deep)]">+</span>
                  </p>
                  <ul className="mb-3 flex flex-col">
                    {links.map((l) => (
                      <li key={l.key}>
                        <a
                          href={l.href}
                          aria-current={l.key === active ? "page" : undefined}
                          className={`${row} ${l.key === active ? "bg-[var(--e-celadon-wash)]" : ""}`}
                          onClick={close}
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                    <li>
                      <a href={order.href} className={`${row} font-semibold text-[var(--e-celadon-deep)]`} onClick={close}>
                        {order.label}
                      </a>
                    </li>
                  </ul>
                  <p className="border-t border-[var(--e-line)] px-3 pb-1 pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--e-muted)]">
                    {nordora.title}
                  </p>
                  <ul className="flex flex-col">
                    {nordora.links.map((l) => (
                      <li key={l.key}>
                        <a href={l.href} className={`${row} flex-col items-start gap-0.5`} onClick={close}>
                          <span>{l.label}</span>
                          {l.note ? <span className="text-sm font-normal leading-snug text-[var(--e-muted)]">{l.note}</span> : null}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="border-t border-[var(--e-line)] px-4 py-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--e-muted)]">{labels.language}</p>
                  <LanguageSwitcher variant="stacked" pathnameOverride={switcherPathname} onLocaleChange={close} />
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
