import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { articleStructuredData, homeStructuredData, organizationStructuredData, pageStructuredData, partnershipStructuredData, serializeStructuredData } from "../src/config/structured-data.ts";
import { locales, localePath } from "../src/i18n/config.ts";
import { businessConfig } from "../src/config/business.ts";

const common = JSON.parse(readFileSync(new URL("../src/i18n/en-common.json", import.meta.url), "utf8"));
const options = {
  url: "https://www.bmygym.com",
  name: "BMYGYM",
  email: "hello@bmygym.com",
  description: common.meta.description as string,
};

test("all languages connect one business, founder and website to matching legal details", () => {
  for (const locale of locales) {
    const graph = organizationStructuredData({...options, locale})["@graph"];
    const organization = graph.find(item => item["@type"] === "Organization")!;
    const founder = graph.find(item => item["@type"] === "Person")!;
    const website = graph.find(item => item["@type"] === "WebSite")!;
    assert.equal(organization["@id"], "https://www.bmygym.com/#organization");
    assert.equal(website["@id"], "https://www.bmygym.com/#website");
    assert.equal(website.publisher?.["@id"], organization["@id"]);
    assert.deepEqual(website.inLanguage, locales);
    assert.equal(organization.founder?.["@id"], founder["@id"]);
    assert.equal(founder.worksFor?.["@id"], organization["@id"]);
    assert.equal(founder.url, options.url + localePath(locale, "founder"));
    assert.equal(founder.jobTitle, businessConfig.founder.jobTitle);
    assert.equal(organization.subjectOf?.url, options.url + localePath(locale, "legal"));
    assert.equal(organization.contactPoint?.["@type"], "ContactPoint");
    assert.equal(organization.contactPoint?.email, options.email);
    assert.equal(organization.contactPoint?.url, options.url + localePath(locale) + "#enquiry");
    assert.equal(organization.address?.["@type"], "PostalAddress");
    assert.equal(organization.address?.addressCountry, "ES");

    const localized = JSON.parse(readFileSync(new URL(`../src/i18n/${locale}-common.json`, import.meta.url), "utf8"));
    const legalOperator = localized.legal.legal.sections[0].paragraphs.join("\n");
    assert.ok(legalOperator.includes(founder.name), locale);
    assert.ok(legalOperator.includes(organization.address!.streetAddress), locale);
    assert.ok(legalOperator.includes(organization.address!.postalCode), locale);
    assert.ok(legalOperator.includes(organization.email!), locale);
  }
});

test("the founder's personal profiles use canonical URLs and stay separate from the business", () => {
  const graph = organizationStructuredData({...options, locale: "en"})["@graph"];
  const organization = graph.find(item => item["@type"] === "Organization")!;
  const founder = graph.find(item => item["@type"] === "Person")!;
  assert.deepEqual(Object.keys(businessConfig.founder.profiles), ["LinkedIn", "XING"]);
  assert.deepEqual(founder.sameAs, [
    "https://www.linkedin.com/in/bojana-p-99a105164",
    "https://www.xing.com/profile/Bojana_Pesic",
  ]);
  assert.equal("sameAs" in organization, false);
  assert.equal("areaServed" in organization, false);
});

test("home emits only its localized WebPage while the layout supplies the shared identity", () => {
  for (const locale of locales) {
    const graph = homeStructuredData({...options, locale})["@graph"];
    assert.equal(graph.length, 1);
    assert.equal(graph[0]["@type"], "WebPage");
    assert.equal(graph[0].url, options.url + localePath(locale));
    assert.equal(graph[0].isPartOf["@id"], options.url + "/#website");
  }
});

test("the founder profile and main pages use localized canonical URLs and shared identity references", () => {
  for (const locale of locales) {
    for (const path of ["founder", "journal", "retreats", "private-consultation", "legal"]) {
      const page = pageStructuredData({url: options.url, locale, path, title: "Example", description: "Description", type: path === "founder" ? "ProfilePage" : "WebPage"})["@graph"][0];
      assert.equal(page.url, options.url + localePath(locale, path));
      assert.equal(page["@id"], page.url + "#webpage");
      assert.equal(page.inLanguage, locale);
      assert.equal(page.publisher["@id"], options.url + "/#organization");
      if (path === "founder") assert.equal(page.mainEntity?.["@id"], options.url + "/#bojana-pesic");
    }
  }
});

test("the partnership identifies the independent Berlin studio and keeps BMYGYM as publisher", () => {
  for (const locale of locales) {
    const page = partnershipStructuredData({ ...options, locale, title: "Architectural Partnerships" })["@graph"][0];
    assert.equal(page.url, options.url + localePath(locale, "architectural-partnerships"));
    assert.equal(page.inLanguage, locale);
    assert.deepEqual(page.about[0], page.publisher);
    assert.deepEqual(page.about[1], {
      "@type": "Organization",
      name: "AKP Architekten Kauschke + Partner",
      url: "https://architekten-kauschke.de/de/",
      logo: options.url + "/images/akp-logo.jpg",
      foundingDate: "1991",
      address: { "@type": "PostalAddress", addressLocality: "Berlin", addressCountry: "DE" },
    });
  }
});

test("an editorial article connects its visible author, dates, image and journal to its own page", () => {
  const graph = articleStructuredData({
    url: options.url,
    locale: "es",
    path: "journal/a-considered-environment",
    title: "A considered environment",
    description: "An editorial example for testing.",
    publishedAt: "2026-12-08",
    modifiedAt: "2026-12-09",
    image: {src: "/images/editorial-example.webp", alt: "Natural light in a wellness space"},
  })["@graph"];
  const article = graph.find(item => item["@type"] === "Article")!;
  const page = graph.find(item => item["@type"] === "WebPage")!;
  assert.ok("mainEntity" in page);
  assert.equal(article["@id"], page.url + "#article");
  assert.equal(article.mainEntityOfPage?.["@id"], page["@id"]);
  assert.equal(page.mainEntity?.["@id"], article["@id"]);
  assert.equal(article.author?.["@id"], options.url + "/#bojana-pesic");
  assert.equal(article.author?.name, businessConfig.founder.name);
  assert.equal(article.author?.url, options.url + "/es/founder");
  assert.equal(article.isPartOf?.["@id"], options.url + "/es/journal#webpage");
  assert.equal(article.datePublished, "2026-12-08");
  assert.equal(article.dateModified, "2026-12-09");
  assert.equal(article.image?.url, options.url + "/images/editorial-example.webp");
  assert.equal(article.image?.caption, "Natural light in a wellness space");
});

test("unprovided publication modification dates and images are not fabricated", () => {
  const article = articleStructuredData({url: options.url, locale: "en", path: "journal/example", title: "Example", description: "Example", publishedAt: "2026-12-08"})["@graph"].find(item => item["@type"] === "Article")!;
  assert.equal("dateModified" in article, false);
  assert.equal("image" in article, false);
});

test("structured data safely survives a description containing an HTML script terminator", () => {
  const graph = organizationStructuredData({...options, locale: "en", description: '</script><script>alert("example")</script>'});
  const serialized = serializeStructuredData(graph);
  assert.equal(serialized.includes("<"), false);
  assert.deepEqual(JSON.parse(serialized), graph);
});
