import Image from "next/image";
import { TextLink } from "@/components/ui/text-link";
import { journalArticlePath, type PublishedJournalArticle } from "@/content/journal";
import { localePath, type Locale } from "@/i18n/config";
import type { EditorialCopy } from "@/i18n/editorial";
import { formatEditorialDate } from "./metadata";

export function JournalPage({ locale, copy, articles }: {
  locale: Locale;
  copy: EditorialCopy["journal"];
  articles: PublishedJournalArticle[];
}) {
  return <div className="section journal-index">
    <header className="journal-introduction">
      <h1 lang="en" dir="ltr">{copy.title}</h1>
      <p className="editorial-lead">{copy.intro}</p>
    </header>
    {articles.length ? <div className="journal-articles">{articles.map(article => {
      const translation = article.translations[locale]!;
      const path = localePath(locale, journalArticlePath(article));
      return <article className="journal-entry" key={article.id}>
        <a href={path} className="journal-entry-image" tabIndex={-1} aria-hidden="true">
          <Image {...article.image} alt="" sizes="(max-width: 767px) 100vw, 40vw" />
        </a>
        <div>
          <h2><a href={path}>{translation.title}</a></h2>
          <p className="editorial-meta"><time dateTime={article.publishedAt}>{formatEditorialDate(locale, article.publishedAt)}</time><span>{copy.categories[article.category]}</span></p>
          <p>{translation.description}</p>
          <TextLink href={path}>{copy.readArticle}</TextLink>
        </div>
      </article>;
    })}</div> : <section className="journal-empty" aria-labelledby="journal-empty-title">
      <h2 id="journal-empty-title">{copy.emptyTitle}</h2>
      <div><p>{copy.emptyText}</p><TextLink href={localePath(locale, "founder")}>{copy.founderLink}</TextLink></div>
    </section>}
    <section className="journal-themes" aria-labelledby="journal-themes-title">
      <h2 id="journal-themes-title">{copy.themesTitle}</h2>
      <ul>{Object.entries(copy.categories).map(([key, title]) => <li key={key}>{title}</li>)}</ul>
    </section>
  </div>;
}
