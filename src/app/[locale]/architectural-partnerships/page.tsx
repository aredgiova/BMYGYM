import { notFound } from "next/navigation";
import { akp, partnershipPath } from "@/config/partnership";
import { siteConfig } from "@/config/site";
import { partnershipStructuredData, serializeStructuredData } from "@/config/structured-data";
import { EditorialLayout } from "@/features/editorial/editorial-layout";
import { editorialMetadata } from "@/features/editorial/metadata";
import { PartnershipPage } from "@/features/partnership/partnership-page";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getPartnershipCopy } from "@/i18n/partnership";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { common } = await getDictionary(locale);
  return editorialMetadata({
    locale,
    path: partnershipPath,
    title: `${common.nav.partnerships} · AKP`,
    description: getPartnershipCopy(locale).description,
    image: { src: "/images/bmygym-akp.png", width: 1200, height: 630, alt: `BMYGYM × ${akp.name}` },
  });
}

export default async function PartnershipRoute({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { common } = await getDictionary(locale);
  const copy = getPartnershipCopy(locale);
  const structuredData = partnershipStructuredData({
    url: siteConfig.url, locale, title: common.nav.partnerships, description: copy.description,
  });
  return (
    <EditorialLayout locale={locale} copy={common}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData(structuredData) }} />
      <PartnershipPage locale={locale} nav={common.nav} copy={copy} />
    </EditorialLayout>
  );
}
