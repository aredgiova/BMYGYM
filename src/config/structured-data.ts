import { locales, localePath, type Locale } from "../i18n/config.ts";
import { businessConfig } from "./business.ts";
import { akp, partnershipPath } from "./partnership.ts";

type IdentityStructuredDataOptions = {
  url: string;
  name: string;
  email: string;
  locale: Locale;
  description: string;
};

type PageStructuredDataOptions = {
  url: string;
  locale: Locale;
  path: string;
  title: string;
  description: string;
  type?: "WebPage" | "ProfilePage" | "CollectionPage";
};

type ArticleStructuredDataOptions = Omit<PageStructuredDataOptions, "type"> & {
  publishedAt: string;
  modifiedAt?: string;
  image?: { src: string; alt: string };
};

function identityIds(url: string) {
  const origin = new URL(url).origin;
  return {
    origin,
    organization: `${origin}/#organization`,
    founder: `${origin}/#bojana-pesic`,
    website: `${origin}/#website`,
  };
}

/** Shared identity, rendered once by the locale layout on every public page. */
export function organizationStructuredData({url, name, email, locale, description}: IdentityStructuredDataOptions) {
  const ids = identityIds(url);
  const {address, founder} = businessConfig;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ids.organization,
        name,
        url: `${ids.origin}/`,
        description,
        email,
        founder: {"@id": ids.founder},
        address: {
          "@type": "PostalAddress",
          "@id": `${ids.origin}/#business-address`,
          streetAddress: `${address.streetAddress}, ${address.extendedAddress}`,
          postalCode: address.postalCode,
          addressLocality: address.addressLocality,
          addressCountry: address.addressCountry,
        },
        contactPoint: {
          "@type": "ContactPoint",
          "@id": `${ids.origin}/#private-enquiries`,
          contactType: "Private enquiries",
          email,
          url: ids.origin + localePath(locale) + "#enquiry",
        },
        subjectOf: {
          "@type": "WebPage",
          "@id": `${ids.origin}${localePath(locale, "legal")}#webpage`,
          url: ids.origin + localePath(locale, "legal"),
        },
      },
      {
        "@type": "Person",
        "@id": ids.founder,
        name: founder.name,
        jobTitle: founder.jobTitle,
        // Keep sharing parameters on the visible links only.
        sameAs: Object.values(founder.profiles).map(href => href.split("?")[0]),
        url: ids.origin + localePath(locale, founder.path),
        worksFor: {"@id": ids.organization},
        mainEntityOfPage: {"@id": `${ids.origin}${localePath(locale, founder.path)}#webpage`},
      },
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: `${ids.origin}/`,
        name,
        inLanguage: [...locales],
        publisher: {"@id": ids.organization},
      },
    ],
  };
}

/** Page-specific identity; canonical URLs follow the same locale convention as metadata. */
export function pageStructuredData({url, locale, path, title, description, type = "WebPage"}: PageStructuredDataOptions) {
  const ids = identityIds(url);
  const pageUrl = ids.origin + localePath(locale, path);
  return {
    "@context": "https://schema.org",
    "@graph": [{
      "@type": type,
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: locale,
      isPartOf: {"@id": ids.website},
      publisher: {"@id": ids.organization},
      about: {"@id": type === "ProfilePage" ? ids.founder : ids.organization},
      ...(type === "ProfilePage" ? {mainEntity: {"@id": ids.founder}} : {}),
    }],
  };
}

/** Backwards-compatible home API; the shared identity is supplied by the layout. */
export function homeStructuredData({url, name, locale, description}: IdentityStructuredDataOptions) {
  return pageStructuredData({url, locale, path: "", title: name, description});
}

export function partnershipStructuredData(options: Omit<PageStructuredDataOptions, "path" | "type">) {
  const page = pageStructuredData({ ...options, path: partnershipPath });
  const webPage = page["@graph"][0];
  return {
    ...page,
    "@graph": [{
      ...webPage,
      about: [
        webPage.about,
        {
          "@type": "Organization",
          name: akp.name,
          url: akp.url,
          logo: new URL(akp.logo.src, options.url).href,
          foundingDate: "1991",
          address: { "@type": "PostalAddress", addressLocality: "Berlin", addressCountry: "DE" },
        },
      ],
    }],
  };
}

/** Only call for a published article whose dates, author and image are visible in HTML. */
export function articleStructuredData({publishedAt, modifiedAt, image, ...page}: ArticleStructuredDataOptions) {
  const ids = identityIds(page.url);
  const pageData = pageStructuredData(page);
  const pageNode = pageData["@graph"][0];
  const articleId = `${pageNode.url}#article`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {...pageNode, mainEntity: {"@id": articleId}},
      {
        "@type": "Article" as const,
        "@id": articleId,
        headline: page.title,
        description: page.description,
        inLanguage: page.locale,
        url: pageNode.url,
        mainEntityOfPage: {"@id": pageNode["@id"]},
        isPartOf: {"@id": `${ids.origin}${localePath(page.locale, "journal")}#webpage`},
        author: {
          "@type": "Person",
          "@id": ids.founder,
          name: businessConfig.founder.name,
          url: ids.origin + localePath(page.locale, businessConfig.founder.path),
        },
        publisher: {"@id": ids.organization},
        datePublished: publishedAt,
        ...(modifiedAt ? {dateModified: modifiedAt} : {}),
        ...(image ? {image: {
          "@type": "ImageObject",
          url: new URL(image.src, `${ids.origin}/`).href,
          caption: image.alt,
        }} : {}),
      },
    ],
  };
}

export function serializeStructuredData(value: unknown): string {
  // A literal '<' could terminate the script element even inside a JSON string.
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
