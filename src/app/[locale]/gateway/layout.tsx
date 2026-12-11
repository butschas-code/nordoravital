import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CookieBanner } from "@/components/cookie-banner";
import { OrganizationJsonLd } from "@/components/seo/organization-json-ld";
import { ROOT_INDEXABLE_ORIGIN, websiteJsonLd } from "@/lib/seo";
import { getRootHomeCopy } from "@/lib/root-site-content";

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
 * own; the pro and homeuse sites keep theirs. Pages render header and footer through
 * `RootFrame`, so each page can tell the language switcher its own path.
 */
export default async function RootSiteLayout({ children, params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getRootHomeCopy(locale);

  return (
    <>
      <OrganizationJsonLd locale={locale} surface="root" description={copy.orgDescription} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd(ROOT_INDEXABLE_ORIGIN, locale, copy.orgDescription)).replace(/</g, "\\u003c"),
        }}
      />
      {children}
      <CookieBanner />
    </>
  );
}
