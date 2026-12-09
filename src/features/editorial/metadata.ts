import type { Metadata } from "next";
import { isIndexingEnabled, siteConfig } from "@/config/site";
import { locales, localePath, type Locale } from "@/i18n/config";

export function editorialMetadata({ locale, path, title, description, image, availableLocales = [...locales], approved = true, article }: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: { src: string; width: number; height: number; alt: string };
  availableLocales?: Locale[];
  approved?: boolean;
  article?: { publishedAt: string; updatedAt?: string; author: string };
}): Metadata {
  const languages = Object.fromEntries(availableLocales.map(language => [language, localePath(language, path)]));
  if (availableLocales.includes("en")) languages["x-default"] = localePath("en", path);
  const url = localePath(locale, path);
  return {
    title,
    description,
    alternates: { canonical: url, languages },
    robots: { index: isIndexingEnabled && approved, follow: isIndexingEnabled },
    openGraph: {
      title, description, url, siteName: siteConfig.name,
      locale: { en: "en_GB", de: "de_DE", es: "es_ES", fr: "fr_FR", ru: "ru_RU", it: "it_IT", ar: "ar_AR" }[locale],
      ...(article ? { type: "article", publishedTime: article.publishedAt, modifiedTime: article.updatedAt, authors: [article.author] } : { type: "website" }),
      ...(image ? { images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] } : {}),
    },
    twitter: { card: image ? "summary_large_image" : "summary", title, description, ...(image ? { images: [image.src] } : {}) },
  };
}

export function formatEditorialDate(locale: Locale, date: string): string {
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}
