import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { pageStructuredData, serializeStructuredData } from "@/config/structured-data";
import { getPublishedArticles } from "@/content/journal";
import { EditorialLayout } from "@/features/editorial/editorial-layout";
import { JournalPage } from "@/features/editorial/journal-page";
import { editorialMetadata } from "@/features/editorial/metadata";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getEditorialCopy } from "@/i18n/editorial";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = getEditorialCopy(locale).journal;
  return editorialMetadata({ locale, path: "journal", title: copy.title, description: copy.description });
}

export default async function JournalRoute({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { common } = await getDictionary(locale);
  const copy = getEditorialCopy(locale).journal;
  const structuredData = pageStructuredData({ url: siteConfig.url, locale, path: "journal", title: copy.title, description: copy.description, type: "CollectionPage" });
  return <EditorialLayout locale={locale} copy={common}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData(structuredData) }} />
    <JournalPage locale={locale} copy={copy} articles={getPublishedArticles(locale)} />
  </EditorialLayout>;
}
