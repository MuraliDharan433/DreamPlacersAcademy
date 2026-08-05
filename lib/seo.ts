import type { Metadata } from "next";
import { courses } from "@/data/courses";
import { siteConfig } from "@/data/site";

interface PageMetaInput {
  title: string;
  description: string;
  path?: string;
}

export function createMetadata({
  title,
  description,
  path = "/",
}: PageMetaInput): Metadata {
  const url = `${siteConfig.url}${path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_IN",
      images: ["/assets/Images/Logo Image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: ["/assets/Images/Logo Image.png"],
    },
  };
}

/**
 * EducationalOrganization + course catalogue, mirroring the JSON-LD from the
 * existing site so the current search listing is preserved on migration.
 */
export function organizationJsonLd() {
  const { address } = siteConfig;

  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteConfig.name,
    alternateName: `${siteConfig.name} IT Training Institute`,
    description: siteConfig.description,
    url: `${siteConfig.url}/`,
    logo: `${siteConfig.url}/assets/Images/Logo%20Image.png`,
    image: `${siteConfig.url}/assets/Images/Logo%20Image.png`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.line1}, ${address.line2}`,
      addressLocality: address.city,
      addressRegion: address.state,
      addressCountry: "IN",
    },
    areaServed: address.city,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "IT Training Courses",
      itemListElement: courses.map((course) => ({
        "@type": "Course",
        name: course.title,
      })),
    },
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function courseJsonLd(input: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: input.name,
    description: input.description,
    url: `${siteConfig.url}${input.path}`,
    provider: {
      "@type": "EducationalOrganization",
      name: siteConfig.name,
      sameAs: siteConfig.url,
    },
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}
