import type { MetadataRoute } from "next";
import { isIndexingEnabled, siteConfig } from "@/config/site";
import { buildSitemap } from "@/config/sitemap";
import { founderContentApproved } from "@/content/founder";
import { journalArticles } from "@/content/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  return buildSitemap({
    url: siteConfig.url,
    indexingEnabled: isIndexingEnabled,
    founderApproved: founderContentApproved,
    articles: journalArticles,
  });
}
