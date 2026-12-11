import Image from "next/image";
import { CookieSettingsButton } from "@/components/cookie-settings-button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { IMAGE_PATHS } from "@/lib/public-images";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  ROOT_ANCHORS,
  ROOT_HOME_SWITCHER_PATHNAME,
  homeSiteHref,
  proSiteHref,
  rootHomeHref,
  rootPageHref,
} from "@/lib/root-site";
import type { RootHomeCopy } from "@/lib/root-site-content";

/**
 * Footer for nordoravital.com: one column per path (sanza Professional, sanza Home, enerG+),
 * company and legal links. Social profiles are left out until real profile URLs exist.
 */
export function RootSiteFooter({
  locale,
  copy,
  switcherPathname = ROOT_HOME_SWITCHER_PATHNAME,
}: {
  locale: string;
  copy: RootHomeCopy;
  switcherPathname?: string;
}) {
  const f = copy.footer;
  const year = new Date().getFullYear();
  const linkClass =
    "inline-flex min-h-11 items-center text-white/85 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-secondary)] pointer-fine:min-h-0 pointer-fine:py-1";
  /** Sentence case, so brand names such as enerG+ keep their spelling. */
  const headingClass = "mb-3 font-heading text-[0.95rem] font-semibold text-white";

  const columns: { title: string; links: { href: string; label: string }[] }[] = [
    {
      title: f.energ,
      links: [
        { href: rootPageHref(locale, "energ-plus"), label: f.energLinks.range },
        { href: rootPageHref(locale, "journal"), label: f.energLinks.guides },
        { href: rootPageHref(locale, "energ-plus/order"), label: f.energLinks.availability },
      ],
    },
    {
      title: f.sanzaPro,
      links: [
        { href: proSiteHref(locale), label: f.sanzaProLinks.site },
        { href: proSiteHref(locale, "/how-it-works"), label: f.sanzaProLinks.howItWorks },
        { href: proSiteHref(locale, "/offers"), label: f.sanzaProLinks.offers },
        { href: proSiteHref(locale, "/contact"), label: f.sanzaProLinks.contact },
      ],
    },
    {
      title: f.sanzaHome,
      links: [
        { href: homeSiteHref(locale), label: f.sanzaHomeLinks.site },
        { href: homeSiteHref(locale, "/programs"), label: f.sanzaHomeLinks.programs },
        { href: homeSiteHref(locale, "/faq"), label: f.sanzaHomeLinks.faq },
      ],
    },
    {
      title: f.company,
      links: [
        { href: rootHomeHref(locale, ROOT_ANCHORS.about), label: f.companyLinks.about },
        { href: rootHomeHref(locale, ROOT_ANCHORS.contact), label: f.companyLinks.contact },
        { href: `mailto:${CONTACT_EMAIL}`, label: CONTACT_EMAIL },
        { href: `tel:${CONTACT_PHONE_TEL}`, label: CONTACT_PHONE_DISPLAY },
      ],
    },
  ];

  /** Legal pages are shared with the professional site. */
  const legalLinks = [
    { href: proSiteHref(locale, "/imprint"), label: f.legalLinks.imprint },
    { href: proSiteHref(locale, "/privacy"), label: f.legalLinks.privacy },
    { href: proSiteHref(locale, "/terms"), label: f.legalLinks.terms },
    { href: proSiteHref(locale, "/cookie-policy"), label: f.legalLinks.cookies },
  ];

  return (
    <footer className="bg-[#082721] text-[#f3f6f4]">
      <div className="mx-auto max-w-[1240px] px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2.4fr] lg:gap-16">
          <div>
            <a
              href={rootHomeHref(locale)}
              aria-label={copy.nav.homeLabel}
              className="inline-flex rounded-[10px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-secondary)]"
            >
              <Image
                src={IMAGE_PATHS.brand.logoCrisp}
              unoptimized
                alt=""
                width={1229}
                height={1127}
                sizes="88px"
                className="h-20 w-auto brightness-0 invert opacity-95"
              />
            </a>
            <p className="mt-5 max-w-[30ch] text-[1rem] leading-[1.6] text-white/80">{f.tagline}</p>
            <div className="mt-8">
              <p className={headingClass}>
                {f.language}
              </p>
              <LanguageSwitcher appearance="onDark" pathnameOverride={switcherPathname} />
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className={headingClass}>{column.title}</h2>
                <ul className="flex flex-col pointer-fine:gap-1.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className={linkClass}>
                        <span>{link.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-6">
          <p className="max-w-[90ch] text-[0.9rem] leading-[1.6] text-white/70">{copy.about.disclosure}</p>
        </div>

        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label={f.legal}>
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={`${linkClass} text-[0.92rem]`}>
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <CookieSettingsButton
                  label={f.legalLinks.cookieSettings}
                  className={`${linkClass} cursor-pointer text-left text-[0.92rem]`}
                />
              </li>
            </ul>
          </nav>
          <p className="text-[0.9rem] text-white/60">{f.rights.replace("{year}", String(year))}</p>
        </div>
      </div>
    </footer>
  );
}
