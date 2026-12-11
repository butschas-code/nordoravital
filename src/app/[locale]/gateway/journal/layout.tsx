import { notFound } from "next/navigation";
import { ENERG_LOCALES } from "@/i18n/routing";

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

/** enerG+ and the journal exist only in ENERG_LOCALES (no Russian; Turkish included). */
export default async function EnergLocaleGate({ children, params }: Props) {
  const { locale } = await params;
  if (!(ENERG_LOCALES as readonly string[]).includes(locale)) notFound();
  return children;
}
