import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { RootAbout } from "@/components/root-site/root-about";
import { RootContact } from "@/components/root-site/root-contact";
import { RootEnergRange } from "@/components/root-site/root-energ-range";
import { RootGuides } from "@/components/root-site/root-guides";
import { RootHero } from "@/components/root-site/root-hero";
import { RootPathways } from "@/components/root-site/root-pathways";
import { pageMetadata } from "@/lib/page-metadata";
import { homeSiteHref, proSiteHref } from "@/lib/root-site";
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

/** nordoravital.com homepage: Nordora Vital as the parent brand of sanza and enerG+. */
export default async function RootHomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getRootHomeCopy(locale);

  return (
    <>
      <RootHero copy={copy.hero} />
      <RootPathways copy={copy.pathways} proHref={proSiteHref(locale)} homeUseHref={homeSiteHref(locale)} />
      <RootEnergRange copy={copy.range} />
      <RootAbout copy={copy.about} />
      <RootGuides copy={copy.guides} />
      <RootContact copy={copy.contact} locale={locale} privacyHref={proSiteHref(locale, "/privacy")} />
    </>
  );
}
