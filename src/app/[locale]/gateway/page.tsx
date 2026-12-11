import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { RootContact } from "@/components/root-site/root-contact";
import { RootDoors, RootPromises } from "@/components/root-site/root-doors";
import { RootJournal } from "@/components/root-site/root-journal";
import { RootFrame } from "@/components/root-site/root-frame";
import { getMyrEurRate } from "@/lib/energ-plus/currency";
import { pageMetadata } from "@/lib/page-metadata";
import { ROOT_ANCHORS, homeSiteHref, proSiteHref } from "@/lib/root-site";
import { getRootRoutingCopy } from "@/lib/root-routing";
import { getRootHomeCopy } from "@/lib/root-site-content";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = getRootHomeCopy(locale);
  return pageMetadata({
    surface: "root",
    locale,
    path: "",
    title: copy.metaTitle,
    description: copy.metaDescription,
  });
}

/**
 * nordoravital.com homepage: a routing page. One promise, two doors (enerG+ and sanza),
 * three reasons to trust us, then the journal and contact. Product detail lives on the brand pages.
 */
export default async function RootHomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getRootHomeCopy(locale);
  const rate = await getMyrEurRate();
  const routing = getRootRoutingCopy(locale);

  return (
    <RootFrame locale={locale}>
      <RootDoors
        copy={routing}
        locale={locale}
        rate={rate}
        proHref={proSiteHref(locale)}
        homeHref={homeSiteHref(locale)}
      />
      <RootPromises copy={routing} id={ROOT_ANCHORS.about} disclosure={copy.about.disclosure} />
      <RootJournal locale={locale} />
      <RootContact copy={copy.contact} locale={locale} privacyHref={proSiteHref(locale, "/privacy")} />
    </RootFrame>
  );
}

export const revalidate = 86400;
