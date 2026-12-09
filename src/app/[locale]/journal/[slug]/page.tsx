import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { articleStructuredData, serializeStructuredData } from "@/config/structured-data";
import { getArticleLocales, getPublishedArticle, getPublishedArticles, journalArticlePath } from "@/content/journal";
import { EditorialLayout } from "@/features/editorial/editorial-layout";
import { EditorialLanguageProvider } from "@/features/editorial/language-provider";
import { ArticlePage } from "@/features/editorial/article-page";
import { editorialMetadata } from "@/features/editorial/metadata";
import { isLocale, locales, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getEditorialCopy } from "@/i18n/editorial";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return [];
  return getPublishedArticles(params.locale).map(article => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const article = getPublishedArticle(locale, slug);
  if (!article) notFound();
  const translation = article.translations[locale]!;
  return editorialMetadata({ locale, path: journalArticlePath(article), title: translation.title, description: translation.description,
    availableLocales: getArticleLocales(article), image: { ...article.image, alt: translation.imageAlt },
    article: { publishedAt: article.publishedAt, updatedAt: article.updatedAt, author: siteConfig.url + localePath(locale, article.author.path) } });
}

export default async function ArticleRoute({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const article = getPublishedArticle(locale, slug);
  if (!article) notFound();
  const { common } = await getDictionary(locale);
  const copy = getEditorialCopy(locale).journal;
  const translation = article.translations[locale]!;
  const publishedLocales = getArticleLocales(article);
  const languagePaths = Object.fromEntries(locales.map(language => [language,
    localePath(language, publishedLocales.includes(language) ? journalArticlePath(article) : "journal"),
  ])) as Record<Locale, string>;
  const structuredData = articleStructuredData({ url: siteConfig.url, locale, path: journalArticlePath(article),
    title: translation.title, description: translation.description, publishedAt: article.publishedAt,
    modifiedAt: article.updatedAt, image: { src: article.image.src, alt: translation.imageAlt } });
  return <EditorialLanguageProvider paths={languagePaths}>
    <EditorialLayout locale={locale} copy={common}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData(structuredData) }} />
      <ArticlePage article={article} locale={locale} copy={copy} />
    </EditorialLayout>
  </EditorialLanguageProvider>;
}
