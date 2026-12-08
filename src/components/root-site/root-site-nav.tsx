"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useDialogFocus } from "@/lib/use-dialog-focus";

export type RootNavLink = { href: string; label: string; note?: string };

export type RootNavProps = {
  solutionsLabel: string;
  solutions: RootNavLink[];
  links: RootNavLink[];
  contact: RootNavLink;
  switcherPathname: string;
  labels: {
    main: string;
    openMenu: string;
    closeMenu: string;
    menuTitle: string;
    language: string;
  };
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-strong)]";

const navItemClass = `inline-flex min-h-11 items-center gap-1.5 rounded-[10px] px-3.5 text-[0.95rem] font-medium text-[var(--text)] transition-[background-color,color] duration-[var(--duration-ui)] ease-[var(--ease-brand)] hover:bg-[var(--panel)] hover:text-[var(--brand-deep)] ${focusRing}`;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      className={`shrink-0 text-[var(--muted)] transition-transform duration-[var(--duration-ui)] ease-[var(--ease-brand)] ${open ? "rotate-180" : ""}`}
    >
      <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Desktop "Solutions" disclosure: a button that reveals a list of links (not an ARIA menu). */
function SolutionsDisclosure({ label, items }: { label: string; items: RootNavLink[] }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className={navItemClass}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <Chevron open={open} />
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="popover-enter absolute left-1/2 top-[calc(100%+10px)] z-[95] w-[23rem] -translate-x-1/2 rounded-[16px] border border-[var(--border)] bg-[var(--surface)] p-2 shadow-[var(--shadow-raised)]"
      >
        <ul className="flex flex-col">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`block rounded-[12px] px-4 py-3 transition-[background-color] duration-[var(--duration-ui)] ease-[var(--ease-brand)] hover:bg-[var(--panel)] ${focusRing}`}
                onClick={() => setOpen(false)}
              >
                <span className="block font-heading text-[1rem] font-semibold text-[var(--text)]">{item.label}</span>
                {item.note ? (
                  <span className="mt-0.5 block text-[0.875rem] leading-snug text-[var(--muted)]">{item.note}</span>
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MobileMenu({ solutionsLabel, solutions, links, contact, switcherPathname, labels }: RootNavProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  useDialogFocus(open, panelRef, triggerRef);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const rowClass = `flex min-h-11 w-full items-center rounded-[12px] px-3 py-2.5 text-base font-medium text-[var(--text)] transition-[background-color] duration-[var(--duration-ui)] ease-[var(--ease-brand)] hover:bg-[var(--panel)] ${focusRing}`;

  return (
    <div className="flex items-center lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        className={`inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-[border-color,background-color] duration-[var(--duration-ui)] ease-[var(--ease-brand)] hover:border-[var(--brand)] hover:bg-[var(--panel)] ${focusRing}`}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? labels.closeMenu : labels.openMenu}
        onClick={() => setOpen((value) => !value)}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>

      {open && typeof document !== "undefined"
        ? createPortal(
            <>
              <button
                type="button"
                tabIndex={-1}
                data-no-press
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
                className="drawer-panel-enter fixed inset-y-0 right-0 z-[500] flex w-[min(100vw,22rem)] flex-col border-l border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-raised)]"
              >
                <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
                  <h2 id={titleId} className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                    {labels.menuTitle}
                  </h2>
                  <button
                    type="button"
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-[10px] text-[var(--muted)] transition-[background-color,color] hover:bg-[var(--panel)] hover:text-[var(--text)] ${focusRing}`}
                    aria-label={labels.closeMenu}
                    onClick={close}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>

                <nav aria-label={labels.main} className="flex-1 overflow-y-auto px-3 py-4">
                  <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                    {solutionsLabel}
                  </p>
                  <ul className="mb-3 flex flex-col">
                    {solutions.map((item) => (
                      <li key={item.href}>
                        <a href={item.href} className={`${rowClass} flex-col items-start gap-0.5`} onClick={close}>
                          <span>{item.label}</span>
                          {item.note ? (
                            <span className="text-sm font-normal leading-snug text-[var(--muted)]">{item.note}</span>
                          ) : null}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <ul className="flex flex-col border-t border-[var(--border)] pt-3">
                    {[...links, contact].map((item) => (
                      <li key={item.href}>
                        <a href={item.href} className={rowClass} onClick={close}>
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="border-t border-[var(--border)] px-4 py-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                    {labels.language}
                  </p>
                  <LanguageSwitcher variant="stacked" pathnameOverride={switcherPathname} onLocaleChange={close} />
                </div>
              </div>
            </>,
            document.body,
          )
        : null}
    </div>
  );
}

export function RootSiteNav(props: RootNavProps) {
  const { solutionsLabel, solutions, links, contact, switcherPathname, labels } = props;
  return (
    <>
      <nav aria-label={labels.main} className="hidden flex-1 justify-center lg:flex">
        <ul className="flex items-center gap-1">
          <li>
            <SolutionsDisclosure label={solutionsLabel} items={solutions} />
          </li>
          {links.map((item) => (
            <li key={item.href}>
              <a href={item.href} className={navItemClass}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex shrink-0 items-center gap-2">
        <div className="hidden items-center gap-2 lg:flex">
          <LanguageSwitcher pathnameOverride={switcherPathname} />
          <a href={contact.href} className="btn-primary min-h-11 whitespace-nowrap px-5 text-[0.95rem]">
            {contact.label}
          </a>
        </div>
        <MobileMenu {...props} />
      </div>
    </>
  );
}
