import { EnergHeader } from "@/components/energ-plus/energ-header";
import { Aurora } from "@/components/motion/ambient";
import { RootFrame } from "@/components/root-site/root-frame";
import { JsonLd } from "@/components/seo/json-ld";
import { ENERG_PATHS, energHref, energSwitcher, getEnergCopy } from "@/lib/energ-plus";
import { localizedUrl, ROOT_INDEXABLE_ORIGIN } from "@/lib/seo";
import { IMAGE_PATHS } from "@/lib/public-images";
import { ROOT_ANCHORS, homeSiteHref, proSiteHref, rootHomeHref } from "@/lib/root-site";
import { getRootHomeCopy } from "@/lib/root-site-content";

export type EnergSection =
  | "hub"
  | "products"
  | "technology"
  | "howToWear"
  | "sizes"
  | "faq"
  | "order"
  | "membership"
  | "journal";

type Crumb = { name: string; path: string };


/**
 * Frame for every enerG+ and journal page: one header (Nordora logo + enerG+ sections), a quiet
 * breadcrumb over the full-bleed hero (plus JSON-LD), the wellness-wear notice and the footer.
 * Every page starts with an `EnergHero`, which runs under the transparent header.
 */
export function EnergShell({
  locale,
  path,
  active,
  crumbs,
  children,
}: {
  locale: string;
  /** Public path after the locale, e.g. `energ-plus/power-shirt`. */
  path: string;
  active: EnergSection;
  /** Breadcrumbs after "Nordora Vital"; the last one is the current page. */
  crumbs: Crumb[];
  children: React.ReactNode;
}) {
  const copy = getEnergCopy(locale);
  const n = copy.nav;
  const items: { key: EnergSection; label: string; path: string }[] = [
    { key: "hub", label: n.overview, path: ENERG_PATHS.hub },
    { key: "technology", label: n.technology, path: ENERG_PATHS.technology },
    { key: "howToWear", label: n.howToWear, path: ENERG_PATHS.howToWear },
    { key: "sizes", label: n.sizes, path: ENERG_PATHS.sizes },
    { key: "faq", label: n.faq, path: ENERG_PATHS.faq },
    { key: "journal", label: n.journal, path: ENERG_PATHS.journal },
    { key: "membership", label: n.membership, path: ENERG_PATHS.membership },
  ];

  const allCrumbs = [{ name: copy.breadcrumbHome, path: "" }, ...crumbs];
  const root = getRootHomeCopy(locale);
  const rn = root.nav;
  const switcherPathname = energSwitcher(path);

  const header = (
    <EnergHeader
      homeHref={rootHomeHref(locale)}
      homeLabel={rn.homeLabel}
      logoSrc={IMAGE_PATHS.brand.logoCrisp}
      hubHref={energHref(locale, ENERG_PATHS.hub)}
      navLabel={n.label}
      links={items.map((i) => ({ key: i.key, label: i.label, href: energHref(locale, i.path) }))}
      active={active}
      order={{ href: energHref(locale, ENERG_PATHS.order), label: n.order, current: active === "order" }}
      nordora={{
        title: "Nordora Vital",
        links: [
          { key: "pro", href: proSiteHref(locale), label: rn.sanzaPro, note: rn.sanzaProNote },
          { key: "home", href: homeSiteHref(locale), label: rn.sanzaHome, note: rn.sanzaHomeNote },
          { key: "about", href: rootHomeHref(locale, ROOT_ANCHORS.about), label: rn.about },
          { key: "contact", href: rootHomeHref(locale, ROOT_ANCHORS.contact), label: rn.contact },
        ],
      }}
      switcherPathname={switcherPathname}
      labels={{ openMenu: rn.openMenu, closeMenu: rn.closeMenu, menuTitle: rn.menuTitle, language: root.footer.language }}
    />
  );

  return (
    <RootFrame locale={locale} switcherPathname={switcherPathname} header={header}>
      <JsonLd
        breadcrumbs={allCrumbs.map((c) => ({ name: c.name, url: localizedUrl(ROOT_INDEXABLE_ORIGIN, locale, c.path) }))}
      />
      <div className="energ relative">
        {children}

        <aside className="relative isolate overflow-hidden band-mint">
          <Aurora tone="sky" className="opacity-60" />
          <div className="mx-auto max-w-[1320px] px-4 py-10 text-[0.86rem] leading-relaxed text-[var(--e-graphite)] sm:px-6 lg:px-8">
            <p className="max-w-[90ch]">{copy.disclaimer}</p>
            <p className="mt-2 max-w-[90ch]">{copy.order.after[2]}</p>
          </div>
        </aside>
      </div>
    </RootFrame>
  );
}
