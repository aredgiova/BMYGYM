import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { getArticleLocales, getPublishedArticle, getPublishedArticles, type JournalArticle } from "../src/content/journal.ts";
import { locales } from "../src/i18n/config.ts";

const fixture: JournalArticle = {
  id: "test-article", slug: "test-article", status: "published", category: "luxury-longevity",
  author: { name: "Bojana Pesic", path: "founder" }, publishedAt: "2026-01-01",
  image: { src: "/images/test.webp", width: 1200, height: 800 },
  translations: {
    en: { status: "published", title: "Test article", description: "Test description", imageAlt: "Test image", body: [{ type: "paragraph", text: "Approved test content." }] },
    es: { status: "draft", title: "Borrador", description: "Descripción", imageAlt: "Imagen", body: [{ type: "paragraph", text: "Borrador de prueba." }] },
  },
};

test("only existing, complete, published translations have routes", () => {
  assert.deepEqual(getArticleLocales(fixture), ["en"]);
  assert.equal(getPublishedArticle("en", fixture.slug, [fixture]), fixture);
  assert.equal(getPublishedArticle("es", fixture.slug, [fixture]), undefined);
  assert.equal(getPublishedArticle("ar", fixture.slug, [fixture]), undefined);
  assert.deepEqual(getPublishedArticles("en", [{ ...fixture, status: "draft" }]), []);
});

test("missing article data and invalid dates cannot become publications", () => {
  const invalidArticles: JournalArticle[] = [
    { ...fixture, publishedAt: undefined },
    { ...fixture, publishedAt: "2026-02-30" },
    { ...fixture, publishedAt: "9999-01-01" },
    { ...fixture, updatedAt: "2025-12-31" },
    { ...fixture, updatedAt: "9999-01-01" },
    { ...fixture, image: undefined },
    { ...fixture, slug: "../unapproved" },
    { ...fixture, translations: { en: { ...fixture.translations.en!, imageAlt: " " } } },
    { ...fixture, translations: { en: { ...fixture.translations.en!, body: [] } } },
  ];
  for (const article of invalidArticles) assert.deepEqual(getPublishedArticles("en", [article]), []);
});

test("canonical slug and identity collisions are withheld rather than publishing arbitrary content", () => {
  assert.deepEqual(getPublishedArticles("en", [fixture, { ...fixture, id: "second" }]), []);
  assert.deepEqual(getPublishedArticles("en", [fixture, { ...fixture, slug: "another-slug" }]), []);
});

test("articles are listed newest first without mutating the source", () => {
  const newer = { ...fixture, id: "newer", slug: "newer", publishedAt: "2026-02-01" };
  const articles = [fixture, newer];
  assert.deepEqual(getPublishedArticles("en", articles).map(article => article.id), ["newer", "test-article"]);
  assert.equal(articles[0], fixture);
});

test("all seven languages include the five founder sections and eight Journal themes", () => {
  for (const locale of locales) {
    const copy = JSON.parse(readFileSync(new URL(`../src/i18n/${locale}-editorial.json`, import.meta.url), "utf8"));
    assert.equal(copy.founder.intro.length, 2, locale);
    const education = copy.founder.sections[0];
    assert.equal(education.id, "academic-background", locale);
    assert.equal(education.qualifications.length, 5, locale);
    assert.equal(new Set(education.qualifications).size, 5, locale);
    assert.equal(education.paragraphs.length, 2, locale);
    assert.equal(copy.founder.sections.length, 5, locale);
    assert.equal(new Set(copy.founder.sections.map((section: { id: string }) => section.id)).size, 5, locale);
    assert.ok(copy.founder.description.trim() && copy.founder.imageAlt.trim(), locale);
    assert.equal(Object.keys(copy.journal.categories).length, 8, locale);
    assert.ok(copy.journal.emptyTitle.trim() && copy.journal.emptyText.trim(), locale);
  }
});
