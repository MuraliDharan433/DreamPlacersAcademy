import type { Metadata } from "next";
import { courses } from "@/data/courses";
import { contentUpdated, mapsUrl, serviceAreas, siteConfig } from "@/data/site";
import type { Course, Guide } from "@/types";

interface PageMetaInput {
  title: string;
  description: string;
  path?: string;
}

/**
 * The generated card from `app/opengraph-image.tsx`. Referenced explicitly
 * because a child segment that declares its own `openGraph` block does not
 * inherit the root file-based image.
 */
const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} — ${siteConfig.tagline}`,
};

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
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [ogImage.url],
    },
  };
}

/**
 * EducationalOrganization + LocalBusiness, extending the JSON-LD from the
 * existing site so the current search listing is preserved on migration.
 *
 * The dual @type matters for local search: `EducationalOrganization` describes
 * what the business is, `LocalBusiness` is what makes it eligible for the map
 * pack and "near me" results.
 */
export function organizationJsonLd() {
  const { address } = siteConfig;

  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: `${siteConfig.name} IT Training Institute`,
    description: siteConfig.description,
    url: `${siteConfig.url}/`,
    logo: `${siteConfig.url}/assets/Images/Logo%20Image.png`,
    image: `${siteConfig.url}/assets/Images/Logo%20Image.png`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.line1}, ${address.line2}`,
      addressLocality: address.city,
      addressRegion: address.state,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    hasMap: mapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "20:00",
      },
    ],
    areaServed: [
      { "@type": "State", name: "Tamil Nadu" },
      ...serviceAreas.cities.map((city) => ({ "@type": "City", name: city })),
    ],
    knowsAbout: [
      "Front-End Development",
      "React",
      "Angular",
      "Next.js",
      "Back-End Development",
      "Full-Stack Development",
      "UI Testing",
      "Mobile Testing",
      "API Testing",
      "Database Testing",
      "Manual Testing",
      "Automation Testing",
      "DevOps",
      "AWS Cloud",
      "Data Analytics",
      "Artificial Intelligence",
      "Machine Learning",
      "UI/UX Design",
    ],
    sameAs: siteConfig.socials
      .map((social) => social.href)
      .filter((href) => href.startsWith("http")),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "IT Training Courses",
      itemListElement: courses.map((course) => ({
        "@type": "Course",
        name: course.title,
        description: course.tagline,
        url: `${siteConfig.url}/courses/${course.slug}`,
      })),
    },
  };
}

/** Tells Google the site name to print above results. */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: `${siteConfig.url}/`,
    inLanguage: "en-IN",
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

/** The catalogue page as an ordered list of course URLs. */
export function courseListJsonLd(items: Pick<Course, "slug" | "title">[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: course.title,
      url: `${siteConfig.url}/courses/${course.slug}`,
    })),
  };
}

export function articleJsonLd(guide: Guide) {
  const organization = {
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
  };

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    mainEntityOfPage: `${siteConfig.url}/guides/${guide.slug}`,
    image: `${siteConfig.url}${ogImage.url}`,
    dateModified: contentUpdated,
    inLanguage: "en-IN",
    author: organization,
    publisher: organization,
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

/**
 * Course schema. `hasCourseInstance` with a mode and duration is what lets
 * Google render the richer course result rather than a plain blue link.
 */
export function courseJsonLd(input: {
  name: string;
  description: string;
  path: string;
  /** ISO 8601 duration, e.g. "P3M" for three months. */
  duration?: string;
  mode?: string;
  image?: string;
}) {
  const courseMode =
    input.mode === "Online"
      ? "Online"
      : input.mode === "Classroom"
        ? "Onsite"
        : "Blended";

  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: input.name,
    description: input.description,
    url: `${siteConfig.url}${input.path}`,
    // encodeURI: asset filenames contain spaces, which are invalid in a URL.
    ...(input.image ? { image: encodeURI(`${siteConfig.url}${input.image}`) } : {}),
    inLanguage: "en-IN",
    provider: {
      "@type": "EducationalOrganization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      sameAs: siteConfig.url,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode,
      ...(input.duration ? { courseWorkload: input.duration } : {}),
      location: {
        "@type": "Place",
        name: siteConfig.name,
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.address.city,
          addressRegion: siteConfig.address.state,
          addressCountry: "IN",
        },
      },
    },
  };
}

/** "6 months" → "P6M" and "2.5 months" → "P2M15D", so schema.org gets a valid ISO 8601 duration. */
export function toIsoDuration(duration: string): string | undefined {
  const match = duration.match(/(\d+)(\.5)?\s*(month|week|year)/i);
  if (!match) return undefined;

  const [, value, half, unit] = match;
  if (half && unit.toLowerCase().startsWith("month")) return `P${value}M15D`;

  const code = unit.toLowerCase().startsWith("month")
    ? "M"
    : unit.toLowerCase().startsWith("week")
      ? "W"
      : "Y";

  return `P${value}${code}`;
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
