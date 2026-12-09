import { locales, type Locale } from "../i18n/config.ts";

export type JournalBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string };

export type JournalTranslation = {
  status: "draft" | "published";
  title: string;
  description: string;
  imageAlt: string;
  body: readonly JournalBlock[];
};

export type JournalCategory =
  | "luxury-longevity"
  | "architectural-wellness"
  | "psychology-wellbeing"
  | "superyacht-wellness"
  | "private-aviation"
  | "residential-wellness"
  | "luxury-hospitality"
  | "european-craftsmanship";

export type JournalArticle = {
  id: string;
  slug: string;
  status: "draft" | "published";
  category: JournalCategory;
  author: { name: "Bojana Pesic"; path: "founder" };
  publishedAt?: string;
  updatedAt?: string;
  image?: { src: string; width: number; height: number };
  translations: Partial<Record<Locale, JournalTranslation>>;
};

export type PublishedJournalArticle = JournalArticle & {
  publishedAt: string;
  image: NonNullable<JournalArticle["image"]>;
};

// Add approved articles here. An empty collection is intentional: the client's
// monthly editorial programme does not authorise fabricated sample publications.
export const journalArticles: readonly JournalArticle[] = [];

function isValidDate(value: string | undefined): value is string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function isArticlePublished(article: JournalArticle): article is PublishedJournalArticle {
  const today = new Date().toISOString().slice(0, 10);
  return article.status === "published"
    && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)
    && Boolean(article.id.trim())
    && isValidDate(article.publishedAt)
    && article.publishedAt <= today
    && (!article.updatedAt || (isValidDate(article.updatedAt) && article.updatedAt >= article.publishedAt && article.updatedAt <= today))
    && Boolean(article.image?.src.startsWith("/images/"))
    && Boolean(article.image && article.image.width > 0 && article.image.height > 0);
}

export function getArticleLocales(article: JournalArticle): Locale[] {
  if (!isArticlePublished(article)) return [];
  return locales.filter(locale => {
    const translation = article.translations[locale];
    return translation?.status === "published"
      && Boolean(translation.title.trim() && translation.description.trim() && translation.imageAlt.trim())
      && translation.body.some(block => block.type === "paragraph" && block.text.trim())
      && translation.body.every(block => block.text.trim());
  });
}

export function getPublishedArticles(locale: Locale, articles: readonly JournalArticle[] = journalArticles): PublishedJournalArticle[] {
  // Conflicting records must not silently choose one canonical URL or identity.
  const slugs = new Map<string, number>();
  const ids = new Map<string, number>();
  for (const article of articles) {
    slugs.set(article.slug, (slugs.get(article.slug) ?? 0) + 1);
    ids.set(article.id, (ids.get(article.id) ?? 0) + 1);
  }
  return articles
    .filter((article): article is PublishedJournalArticle => slugs.get(article.slug) === 1 && ids.get(article.id) === 1
      && isArticlePublished(article) && getArticleLocales(article).includes(locale))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPublishedArticle(locale: Locale, slug: string, articles: readonly JournalArticle[] = journalArticles): PublishedJournalArticle | undefined {
  return getPublishedArticles(locale, articles).find(article => article.slug === slug);
}

export function journalArticlePath(article: Pick<JournalArticle, "slug">): string {
  return `journal/${article.slug}`;
}
