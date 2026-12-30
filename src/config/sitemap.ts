import type { MetadataRoute } from "next";
import { locales, localePath } from "../i18n/config.ts";
import { partnershipPath } from "./partnership.ts";
import { getArticleLocales, getPublishedArticles, journalArticlePath, type JournalArticle } from "../content/journal.ts";

type SitemapOptions = {
  url: string;
  indexingEnabled: boolean;
  founderApproved: boolean;
  articles: readonly JournalArticle[];
};

/** Build only canonical, indexable URLs, with alternates for actual translations. */
export function buildSitemap({url, indexingEnabled, founderApproved, articles}: SitemapOptions): MetadataRoute.Sitemap {
  if (!indexingEnabled) return [];
  const origin = new URL(url).origin;
  const pages = ["", partnershipPath, "retreats", "private-consultation", "journal", ...(founderApproved ? ["founder"] : [])];
  const entries: MetadataRoute.Sitemap = pages.flatMap(page => {
    const languages = Object.fromEntries([
      ...locales.map(locale => [locale, origin + localePath(locale, page)]),
      ["x-default", origin + localePath("en", page)],
    ]);
    return locales.map(locale => ({
      url: origin + localePath(locale, page),
      changeFrequency: "monthly" as const,
      priority: page ? 0.7 : locale === "en" ? 1 : 0.9,
      alternates: {languages},
    }));
  });

  for (const locale of locales) {
    for (const article of getPublishedArticles(locale, articles)) {
      const articleLocales = getArticleLocales(article);
      const path = journalArticlePath(article);
      const languages = Object.fromEntries([
        ...articleLocales.map(language => [language, origin + localePath(language, path)]),
        // There is no English fallback unless that translation has been published.
        ...(articleLocales.includes("en") ? [["x-default", origin + localePath("en", path)]] : []),
      ]);
      entries.push({
        url: origin + localePath(locale, path),
        lastModified: article.updatedAt || article.publishedAt,
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: {languages},
      });
    }
  }
  return entries;
}
