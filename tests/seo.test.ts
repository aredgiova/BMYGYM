import assert from "node:assert/strict";
import test from "node:test";
import { buildSitemap } from "../src/config/sitemap.ts";
import { locales, localePath } from "../src/i18n/config.ts";
import { type JournalArticle } from "../src/content/journal.ts";

const site = {url: "https://www.bmygym.com", indexingEnabled: true, founderApproved: false, articles: []};
const article: JournalArticle = {
  id: "test-editorial",
  slug: "test-editorial",
  status: "published",
  category: "luxury-longevity",
  author: {name: "Bojana Pesic", path: "founder"},
  publishedAt: "2026-12-01",
  updatedAt: "2026-12-08",
  image: {src: "/images/test-editorial.webp", width: 1200, height: 800},
  translations: {
    en: {status: "published", title: "Editorial test", description: "An editorial fixture.", imageAlt: "A studio", body: [{type: "paragraph", text: "Approved English article."}]},
    es: {status: "published", title: "Prueba editorial", description: "Un ejemplo editorial.", imageAlt: "Un estudio", body: [{type: "paragraph", text: "Artículo aprobado en español."}]},
    ar: {status: "draft", title: "Draft", description: "Draft", imageAlt: "Draft", body: [{type: "paragraph", text: "Draft."}]},
  },
};

test("previews never list indexable pages, even with approved founder and published articles", () => {
  assert.deepEqual(buildSitemap({...site, indexingEnabled: false, founderApproved: true, articles: [article]}), []);
});

test("main-page sitemap alternates resolve to all seven actual canonical language routes", () => {
  const entries = buildSitemap(site);
  const pages = ["", "architectural-partnerships", "retreats", "private-consultation", "journal"];
  assert.equal(entries.length, locales.length * pages.length);
  assert.equal(new Set(entries.map(entry => entry.url)).size, entries.length);
  for (const page of pages) {
    for (const locale of locales) {
      const entry = entries.find(item => item.url === site.url + localePath(locale, page));
      assert.ok(entry, `${locale}/${page}`);
      assert.equal(entry.alternates?.languages?.["x-default"], site.url + localePath("en", page));
      for (const alternate of locales) {
        assert.equal(entry.alternates?.languages?.[alternate], site.url + localePath(alternate, page));
      }
    }
  }
  assert.equal(entries.some(entry => /\/(founder|legal|privacy|cookies|accessibility)$/.test(entry.url)), false);
});

test("founder enters the sitemap in every language only after editorial approval", () => {
  const entries = buildSitemap({...site, founderApproved: true});
  assert.equal(entries.filter(entry => entry.url.endsWith("/founder")).length, locales.length);
});

test("articles list published translations only, with accurate dates and reciprocal alternates", () => {
  const entries = buildSitemap({...site, articles: [article, {...article, id: "draft", slug: "draft", status: "draft"}]}).filter(entry => entry.url.includes("/journal/"));
  assert.equal(entries.length, 2);
  for (const entry of entries) {
    assert.equal(entry.lastModified, article.updatedAt);
    assert.deepEqual(entry.alternates?.languages, {
      en: site.url + "/journal/test-editorial",
      es: site.url + "/es/journal/test-editorial",
      "x-default": site.url + "/journal/test-editorial",
    });
  }
  assert.equal(entries.some(entry => entry.url.includes("/ar/") || entry.url.endsWith("/draft")), false);
});

test("an article without an English publication never advertises a nonexistent English fallback", () => {
  const spanishOnly = {...article, translations: {es: article.translations.es}};
  const entries = buildSitemap({...site, articles: [spanishOnly]}).filter(entry => entry.url.includes("/journal/"));
  assert.equal(entries.length, 1);
  assert.deepEqual(entries[0].alternates?.languages, {es: site.url + "/es/journal/test-editorial"});
});
