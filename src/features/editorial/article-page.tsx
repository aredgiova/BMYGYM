import Image from "next/image";
import { TextLink } from "@/components/ui/text-link";
import type { PublishedJournalArticle } from "@/content/journal";
import { localePath, type Locale } from "@/i18n/config";
import type { EditorialCopy } from "@/i18n/editorial";
import { formatEditorialDate } from "./metadata";

export function ArticlePage({ article, locale, copy }: {
  article: PublishedJournalArticle;
  locale: Locale;
  copy: EditorialCopy["journal"];
}) {
  const translation = article.translations[locale]!;
  return <article className="section journal-article">
    <header>
      <TextLink href={localePath(locale, "journal")}>{copy.back}</TextLink>
      <h1>{translation.title}</h1>
      <p className="editorial-lead">{translation.description}</p>
      <p className="editorial-meta">
        <span>{copy.by} <a href={localePath(locale, article.author.path)} rel="author"><bdi dir="ltr">{article.author.name}</bdi></a></span>
        <span>{copy.published} <time dateTime={article.publishedAt}>{formatEditorialDate(locale, article.publishedAt)}</time></span>
        {article.updatedAt && article.updatedAt !== article.publishedAt ? <span>{copy.updated} <time dateTime={article.updatedAt}>{formatEditorialDate(locale, article.updatedAt)}</time></span> : null}
      </p>
    </header>
    <figure className="journal-article-image">
      <Image {...article.image} alt={translation.imageAlt} preload sizes="(max-width: 767px) 100vw, 80vw" />
    </figure>
    <div className="journal-prose">{translation.body.map((block, index) => block.type === "heading"
      ? <h2 key={index}>{block.text}</h2>
      : <p key={index}>{block.text}</p>)}</div>
    <div className="journal-article-back"><TextLink href={localePath(locale, "journal")}>{copy.back}</TextLink></div>
  </article>;
}
