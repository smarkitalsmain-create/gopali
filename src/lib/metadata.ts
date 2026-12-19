import type { Metadata } from "next";
import { site } from "@/content/site";

interface PageMetaInput {
  title?: string;
  description?: string;
  path: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  noIndex?: boolean;
}

/** Unique, canonical metadata for every page. */
export function pageMetadata({
  title,
  description = site.seo.description,
  path,
  type = "website",
  publishedTime,
  noIndex,
}: PageMetaInput): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : site.seo.title;
  return {
    title: title ? title : { absolute: site.seo.title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: site.seo.locale,
      type,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Person structured data. Only verified, published facts. */
export function personJsonLd(currentOrg?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: site.designation,
    description: site.seo.description,
    email: `mailto:${site.contact.email}`,
    sameAs: [site.contact.linkedin],
    knowsLanguage: site.languages,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: site.location.region,
      addressCountry: "IN",
    },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Indira Gandhi National Open University" },
    ],
    knowsAbout: ["Internal audit", "Internal financial controls", "Goods and Services Tax", "Data analysis", "Financial reporting"],
    ...(currentOrg ? { worksFor: { "@type": "Organization", name: currentOrg } } : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function jsonLdScript(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
