import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CookieBanner } from "@/components/cookie-banner";
import { RootSiteFooter } from "@/components/root-site/root-site-footer";
import { RootSiteHeader } from "@/components/root-site/root-site-header";
import { OrganizationJsonLd } from "@/components/seo/organization-json-ld";
import { getRootHomeCopy } from "@/lib/root-site-content";
import { ROOT_INDEXABLE_ORIGIN } from "@/lib/seo";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export const metadata: Metadata = {
  metadataBase: new URL(ROOT_INDEXABLE_ORIGIN),
};

/**
 * Umbrella site on nordoravital.com (internal namespace `/[locale]/gateway`, public URL
 * `/{locale}`; see `src/lib/root-site.ts`). Header, footer and Organization schema are its
 * own; the pro and homeuse sites keep theirs.
 */
export default async function RootSiteLayout({ children, params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getRootHomeCopy(locale);

  return (
    <>
      <OrganizationJsonLd locale={locale} surface="root" description={copy.orgDescription} />
      <div className="flex min-h-full flex-col">
        <RootSiteHeader locale={locale} copy={copy} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <RootSiteFooter locale={locale} copy={copy} />
      </div>
      <CookieBanner />
    </>
  );
}
