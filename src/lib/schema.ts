import type { BlogPost } from "@/content/blog";
import type { FaqItem } from "@/data/site";
import {
  brandProfiles,
  emailMagnetConfig,
  founderConfig,
  pricingPlans,
  productPortfolio,
  siteConfig,
} from "@/data/site";
import { type Author, defaultAuthor } from "@/data/authors";
import type { Locale } from "@/i18n/config";
import { localizedHref } from "@/i18n/href";

const base = siteConfig.url;

// Every builder takes an optional `lang` defaulting to "en" so existing call
// sites (and the tests that pin their output) are unchanged. Localised pages
// pass "it" to get `inLanguage` and `/it/...` URLs.
const supportLanguages = ["en", "it"];

// What the studio does, for Google and AI assistants. Services first: they are what
// small businesses search for; the products follow.
const organizationTopics = [
  "Custom software for small businesses",
  "Business process automation",
  "AI automation",
  "Email automation",
  "Quote automation",
  "Booking management",
  "Chrome extensions",
  "Shopify apps",
];

export function buildOrganizationSchema(description = siteConfig.description) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.companyName,
    url: base,
    logo: `${base}${siteConfig.logo}`,
    description,
    email: siteConfig.supportEmail,
    // The city only: there is no studio to visit, and the registered street (a
    // residence) stays in the legal pages, where the law asks for it.
    address: {
      "@type": "PostalAddress",
      addressLocality: "Milan",
      addressCountry: "IT",
    },
    vatID: "IT13625480960",
    foundingDate: "2024",
    areaServed: { "@type": "Country", name: "Italy" },
    knowsAbout: organizationTopics,
    founder: {
      "@type": "Person",
      name: founderConfig.name,
      url: `${base}${founderConfig.href}`,
      sameAs: defaultAuthor.sameAs,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: siteConfig.supportEmail,
      availableLanguage: supportLanguages,
    },
    sameAs: brandProfiles,
  };
}

export function buildWebsiteSchema(lang: Locale = "en", description = siteConfig.description) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: base,
    description,
    inLanguage: lang,
  };
}

export function buildFounderSchema(lang: Locale = "en", description = founderConfig.description) {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: founderConfig.name,
    description,
    url: `${base}${localizedHref(lang, founderConfig.href)}`,
    inLanguage: lang,
    about: {
      "@type": "Organization",
      name: siteConfig.companyName,
      url: base,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Milan",
        addressCountry: "IT",
      },
      knowsAbout: founderConfig.focusAreas,
    },
  };
}

/**
 * The founder as a Person. `description` is the page's own copy in its
 * language (the founder page passes it), the English bio otherwise.
 */
export function buildPersonSchema(author: Author = defaultAuthor, description: string = author.bio) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    jobTitle: author.role,
    description,
    url: author.url,
    ...(author.image ? { image: `${base}${author.image}` } : {}),
    sameAs: author.sameAs,
    worksFor: {
      "@type": "Organization",
      name: siteConfig.companyName,
      url: base,
    },
  };
}

export function buildSoftwareSchema() {
  const proPlan = pricingPlans.find((plan) => plan.name === "PRO plan");
  const freePlan = pricingPlans.find((plan) => plan.name === "Free plan");

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: emailMagnetConfig.name,
    image: `${base}${emailMagnetConfig.icon}`,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Chrome Extension",
    operatingSystem: "Windows, macOS, Linux, ChromeOS",
    description: "Chrome extension for extracting email addresses from websites while browsing. Free plan with local autosave, and copy and export from up to 15 sites a day, up to 100 addresses per file. PRO removes the daily limit and adds full Contact-page results, one list across pages, whole-site search, bulk extraction from URL lists and export with no cap, for $19 lifetime.",
    keywords: "email extractor, Chrome extension, email finder, lead generation, prospecting, CSV export, browser email extraction",
    url: `${base}${emailMagnetConfig.href}`,
    downloadUrl: emailMagnetConfig.secondaryCta.href,
    sameAs: [emailMagnetConfig.secondaryCta.href, emailMagnetConfig.productHuntUrl],
    isPartOf: {
      "@type": "Organization",
      name: siteConfig.companyName,
      url: base,
    },
    offers: [
      {
        "@type": "Offer",
        name: freePlan?.name ?? "Free Plan",
        price: 0,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: emailMagnetConfig.secondaryCta.href,
        category: "Free Plan",
        description: "Email extraction, local autosave, copy and export from up to 15 sites a day, CSV and TXT export up to 100 addresses per file"
      },
      {
        "@type": "Offer",
        name: proPlan?.name ?? "PRO Plan",
        price: Number(proPlan?.price.replace("$", "") ?? 19),
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: emailMagnetConfig.primaryCta.href,
        category: "Lifetime access",
        description: "No daily limit, full Contact-page results, one list across pages, whole-site search, bulk extraction from URL lists, export with no cap, priority support"
      }
    ],
    featureList: [
      "Extract emails while browsing",
      "CSV and TXT export",
      "One-click email collection",
      "Company directory support",
      "Contact page email detection",
      "Automatic Contact page reading when a page shows 0 to 2 emails",
      "Decoding of emails protected by Cloudflare email obfuscation",
      "Local autosave you control",
      "Full Contact page results and no daily limit (PRO)",
      "One list of emails across pages (PRO)",
      "Whole-site search, up to 20 pages (PRO)",
      "Bulk extraction from URL lists (PRO)",
      "Export with no cap (PRO)"
    ],
    publisher: {
      "@type": "Organization",
      name: siteConfig.companyName,
      url: base,
    },
  };
}

/**
 * SoftwareApplication schema for a portfolio product. Google's rich result
 * requires one of offers/review/aggregateRating, so `offers` is mandatory —
 * pass the product's real pricing (a free Offer, or an AggregateOffer range).
 */
export function buildProductSoftwareSchema(
  product = productPortfolio[0],
  offers: Record<string, unknown> | Array<Record<string, unknown>>,
  sameAs?: string[],
) {
  const isShopifyApp = product.category.toLowerCase().includes("shopify");
  const resolvedSameAs = sameAs ?? (product.externalUrl ? [product.externalUrl] : undefined);

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    image: `${base}${product.icon}`,
    applicationCategory: isShopifyApp ? "BusinessApplication" : "UtilitiesApplication",
    operatingSystem: isShopifyApp ? "Web" : "Windows, macOS, Linux, ChromeOS",
    description: product.description,
    url: `${base}${product.href}`,
    sameAs: resolvedSameAs,
    offers,
    publisher: {
      "@type": "Organization",
      name: siteConfig.companyName,
      url: base,
      logo: `${base}${siteConfig.logo}`,
    },
  };
}

export function buildItemListSchema(
  name: string,
  items: Array<{ name: string; href: string; description?: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${base}${item.href}`,
      name: item.name,
      description: item.description,
    })),
  };
}

/**
 * The four jobs the studio automates (the home's "What we automate"), one Service
 * each, so search and AI assistants read what is sold, not only who sells it.
 * Names and descriptions are the visible copy of the page, in its language.
 * No inLanguage: schema.org does not define it on Service (Ahrefs flagged it,
 * 22 Nov 2026); the page's WebSite/WebPage nodes carry the language.
 */
export function buildServicesSchema(
  items: Array<{ title: string; does: string }>,
  lang: Locale = "en",
) {
  const url = `${base}${localizedHref(lang, "/")}#services`;
  return {
    "@context": "https://schema.org",
    "@graph": items.map((item) => ({
      "@type": "Service",
      name: item.title.replace(/\.$/, ""),
      description: item.does,
      serviceType: "Custom software and automation for small businesses",
      url,
      provider: { "@type": "Organization", name: siteConfig.companyName, url: base },
    })),
  };
}

/** One service on its own page, e.g. the quote software page. */
export function buildServicePageSchema(
  service: { name: string; description: string; path: string },
  lang: Locale = "en",
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    serviceType: "Custom software and automation for small businesses",
    areaServed: { "@type": "Country", name: "Italy" },
    url: `${base}${localizedHref(lang, service.path)}`,
    provider: { "@type": "Organization", name: siteConfig.companyName, url: base },
  };
}

export function buildFaqSchema(items: FaqItem[], lang: Locale = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; href: string }>,
  lang: Locale = "en",
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${base}${localizedHref(lang, item.href)}`,
    })),
  };
}

/**
 * A page that is neither an article nor a product: the search guides and the blog
 * index. It names the page and ties it to the site and to what it is about, so a
 * guide is more than a body of text under the site-wide Organization.
 */
export function buildWebPageSchema(input: {
  name: string;
  description?: string;
  href: string;
  type?: "WebPage" | "CollectionPage";
  about?: { name: string; href: string };
  lang?: Locale;
}) {
  const lang = input.lang ?? "en";
  return {
    "@context": "https://schema.org",
    "@type": input.type ?? "WebPage",
    name: input.name,
    ...(input.description ? { description: input.description } : {}),
    url: `${base}${localizedHref(lang, input.href)}`,
    inLanguage: lang,
    isPartOf: { "@type": "WebSite", name: siteConfig.name, url: base },
    ...(input.about
      ? { about: { "@type": "SoftwareApplication", name: input.about.name, url: `${base}${input.about.href}` } }
      : {}),
  };
}

export function buildArticleSchema(post: BlogPost) {
  const publishedTime = new Date(post.date);
  const modifiedTime = new Date(post.updated);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    inLanguage: post.lang,
    headline: post.title,
    description: post.description,
    image: post.featuredImage ? `${base}${post.featuredImage}` : `${base}${siteConfig.logo}`,
    keywords: post.tags,
    datePublished: Number.isNaN(publishedTime.getTime()) ? post.date : publishedTime.toISOString(),
    dateModified: Number.isNaN(modifiedTime.getTime()) ? post.updated : modifiedTime.toISOString(),
    articleSection: post.tags,
    author: {
      "@type": "Person",
      name: defaultAuthor.name,
      jobTitle: defaultAuthor.role,
      url: defaultAuthor.url,
      ...(defaultAuthor.image ? { image: `${base}${defaultAuthor.image}` } : {}),
      worksFor: {
        "@type": "Organization",
        name: siteConfig.companyName,
        url: base,
      },
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.companyName,
      url: base,
      logo: {
        "@type": "ImageObject",
        url: `${base}${siteConfig.logo}`,
      },
    },
    // The post's own URL: an Italian translation lives at its /it slug.
    mainEntityOfPage: `${base}${localizedHref(post.lang, `/blog/${post.slug}`)}`,
  };
}

export function buildHowToSchema(input: {
  name: string;
  description: string;
  path: string;
  steps: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: input.name,
    description: input.description,
    url: `${base}${input.path}`,
    step: input.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step,
      text: step,
    })),
  };
}

export function buildVideoSchema(input: {
  name: string;
  description: string;
  thumbnailUrl: string;
  uploadDate: string;
  embedUrl: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: input.name,
    description: input.description,
    thumbnailUrl: [`${base}${input.thumbnailUrl}`],
    uploadDate: input.uploadDate,
    embedUrl: input.embedUrl,
    publisher: {
      "@type": "Organization",
      name: siteConfig.companyName,
      logo: {
        "@type": "ImageObject",
        url: `${base}${siteConfig.logo}`,
      },
    },
  };
}

export function buildContactPointSchema(lang: Locale = "en", name = "Contact Dentoku Dev Support") {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name,
    url: `${base}${localizedHref(lang, "/contact")}`,
    inLanguage: lang,
    about: {
      "@type": "Organization",
      name: siteConfig.companyName,
      url: base,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: siteConfig.supportEmail,
        availableLanguage: supportLanguages,
      },
    },
  };
}
