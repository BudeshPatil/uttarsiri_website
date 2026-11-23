import type { Metadata } from "next";
import { SITE, SOCIAL_LINKS } from "@/constants/site";

/**
 * Single source of truth for search and social metadata.
 */
export const SEO = {
  defaultTitle: `${SITE.name} | Authentic North Karnataka Groceries`,
  defaultDescription:
    "Shop traditional grains, millets, pulses, flours, spices, chutney powders and regional specialities from North Karnataka — delivered to your home.",
  keywords: [
    "Uttar Siri",
    "North Karnataka groceries",
    "millets online",
    "jowar flour",
    "chutney powder",
    "pulses and dals",
    "traditional Karnataka food",
    "regional sweets",
    "organic millets India",
  ],
  locale: "en_IN",
  priceRange: "₹₹",
  logo: "/logo/favicons/favicon-192x192.png",
  ogImageAlt: `${SITE.name} — authentic North Karnataka groceries`,
  address: {
    streetAddress: SITE.address,
    addressLocality: "North Karnataka",
    addressRegion: "Karnataka",
    postalCode: "",
    addressCountry: "IN",
  },
  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "19:00",
  },
  services: [
    {
      name: "Grains & millets",
      path: "/en/categories",
      description: "Traditional grains and millets from North Karnataka.",
    },
    {
      name: "Pulses & dals",
      path: "/en/categories",
      description: "Everyday pulses and dals for regional kitchens.",
    },
    {
      name: "Chutney powders & spices",
      path: "/en/categories",
      description: "Homestyle chutney powders and spices.",
    },
  ],
} as const;

export const ORGANIZATION_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export function absoluteUrl(path = "/") {
  return new URL(path, SITE.url).toString();
}

type PageMetadataInput = {
  title?: string;
  absoluteTitle?: string;
  description?: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
  noIndex?: boolean;
};

export function pageMetadata({
  title,
  absoluteTitle,
  description = SEO.defaultDescription,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  section,
  tags,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const socialTitle = absoluteTitle ?? (title ? `${title} | ${SITE.name}` : SEO.defaultTitle);
  const images =
    type === "article"
      ? undefined
      : [{ url: "/opengraph-image", width: 1200, height: 630, alt: SEO.ogImageAlt }];

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: SEO.locale,
      siteName: SITE.name,
      url: path,
      title: socialTitle,
      description,
      images,
      ...(type === "article" && {
        publishedTime,
        modifiedTime: modifiedTime ?? publishedTime,
        section,
        tags,
        authors: [SITE.url],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: images?.map((image) => image.url),
    },
    ...(noIndex && { robots: { index: false, follow: true } }),
  };
}

type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function webPageSchema({
  type = "WebPage",
  name,
  description,
  path,
}: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
  };
}

export function faqSchema(faqs: ReadonlyArray<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "Store"],
    "@id": ORGANIZATION_ID,
    name: SITE.name,
    url: SITE.url,
    description: SEO.defaultDescription,
    slogan: SITE.tagline,
    logo: { "@type": "ImageObject", url: absoluteUrl(SEO.logo), width: 192, height: 192 },
    image: absoluteUrl(SEO.logo),
    email: SITE.email,
    telephone: SITE.phone,
    priceRange: SEO.priceRange,
    address: { "@type": "PostalAddress", ...SEO.address },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: SEO.openingHours.days,
      opens: SEO.openingHours.opens,
      closes: SEO.openingHours.closes,
    },
    areaServed: [
      { "@type": "State", name: "Karnataka" },
      { "@type": "Country", name: "India" },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: SITE.phone,
      email: SITE.email,
      availableLanguage: ["English", "Kannada", "Hindi"],
      areaServed: "IN",
    },
    knowsAbout: SEO.services.map((service) => service.name),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "North Karnataka grocery catalogue",
      itemListElement: SEO.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: service.name,
          description: service.description,
          url: absoluteUrl(service.path),
        },
      })),
    },
    sameAs: SOCIAL_LINKS.map((link) => link.href),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    description: SEO.defaultDescription,
    inLanguage: ["en-IN", "kn", "hi"],
    publisher: { "@id": ORGANIZATION_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE.url}/en/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}
