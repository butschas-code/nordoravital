import { RootSiteFooter } from "@/components/root-site/root-site-footer";
import { RootSiteHeader } from "@/components/root-site/root-site-header";
import { getRootHomeCopy } from "@/lib/root-site-content";

/** Header, main landmark and footer for every page of the umbrella site. */
export function RootFrame({
  locale,
  switcherPathname,
  children,
  header,
}: {
  locale: string;
  /** Pathname the language switcher localizes (see `rootSwitcherPathname`). */
  switcherPathname?: string;
  children: React.ReactNode;
  /** Replaces the umbrella header, e.g. with the single enerG+ header. */
  header?: React.ReactNode;
}) {
  const copy = getRootHomeCopy(locale);
  return (
    <div className="root-site flex min-h-full flex-col">
      {header ?? <RootSiteHeader locale={locale} copy={copy} switcherPathname={switcherPathname} />}
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <RootSiteFooter locale={locale} copy={copy} switcherPathname={switcherPathname} />
    </div>
  );
}
