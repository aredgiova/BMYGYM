import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { pageStructuredData, serializeStructuredData } from "@/config/structured-data";
import { founderContentApproved, founderPortrait } from "@/content/founder";
import { EditorialLayout } from "@/features/editorial/editorial-layout";
import { FounderPage } from "@/features/editorial/founder-page";
import { editorialMetadata } from "@/features/editorial/metadata";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getEditorialCopy } from "@/i18n/editorial";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = getEditorialCopy(locale).founder;
  return editorialMetadata({ locale, path: "founder", title: copy.title, description: copy.description,
    approved: founderContentApproved, image: { ...founderPortrait, alt: copy.imageAlt } });
}

export default async function FounderRoute({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { common } = await getDictionary(locale);
  const copy = getEditorialCopy(locale).founder;
  const structuredData = pageStructuredData({ url: siteConfig.url, locale, path: "founder", title: copy.title, description: copy.description, type: "ProfilePage" });
  return <EditorialLayout locale={locale} copy={common}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData(structuredData) }} />
    <FounderPage locale={locale} copy={copy} />
  </EditorialLayout>;
}
