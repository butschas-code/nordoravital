import Image from "next/image";
import { RootSiteNav } from "@/components/root-site/root-site-nav";
import { IMAGE_PATHS } from "@/lib/public-images";
import {
  ROOT_ANCHORS,
  ROOT_HOME_SWITCHER_PATHNAME,
  homeSiteHref,
  proSiteHref,
  rootHomeHref,
  rootPageHref,
} from "@/lib/root-site";
import type { RootHomeCopy } from "@/lib/root-site-content";

/** Header for the nordoravital.com umbrella site. The pro and homeuse sites keep their own headers. */
export function RootSiteHeader({
  locale,
  copy: fullCopy,
  switcherPathname = ROOT_HOME_SWITCHER_PATHNAME,
}: {
  locale: string;
  copy: RootHomeCopy;
  /** Pathname the language switcher localizes; defaults to the homepage. */
  switcherPathname?: string;
}) {
  const copy = fullCopy.nav;
  return (
    <header className="sticky top-0 z-[90] border-b border-[var(--border)] bg-[var(--brand-header-bg)] backdrop-blur-md">
      <div className="mx-auto flex min-h-[76px] max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href={rootHomeHref(locale)}
          aria-label={copy.homeLabel}
          className="inline-flex min-h-11 shrink-0 items-center rounded-[10px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-strong)]"
        >
          <Image
            src={IMAGE_PATHS.brand.logoCrisp}
              unoptimized
            alt=""
            width={1229}
            height={1127}
            priority
            sizes="64px"
            className="h-[52px] w-auto sm:h-[60px]"
          />
        </a>
        <RootSiteNav
          solutionsLabel={copy.solutions}
          solutions={[
            { href: rootPageHref(locale, "energ-plus"), label: copy.energPlus, note: copy.energPlusNote },
            { href: proSiteHref(locale), label: copy.sanzaPro, note: copy.sanzaProNote },
            { href: homeSiteHref(locale), label: copy.sanzaHome, note: copy.sanzaHomeNote },
          ]}
          links={[
            { href: rootPageHref(locale, "journal"), label: copy.guides },
            { href: rootHomeHref(locale, ROOT_ANCHORS.about), label: copy.about },
          ]}
          contact={{ href: rootHomeHref(locale, ROOT_ANCHORS.contact), label: copy.contact }}
          switcherPathname={switcherPathname}
          labels={{
            main: copy.mainLabel,
            openMenu: copy.openMenu,
            closeMenu: copy.closeMenu,
            menuTitle: copy.menuTitle,
            language: fullCopy.footer.language,
          }}
        />
      </div>
    </header>
  );
}
