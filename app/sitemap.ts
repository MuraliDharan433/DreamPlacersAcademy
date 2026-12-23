import type { MetadataRoute } from "next";
import { contentUpdated, siteConfig } from "@/data/site";
import { getCourseSlugs, getGuides } from "@/lib/api";

const staticRoutes = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.8 },
  { path: "/courses", priority: 0.9 },
  { path: "/placements", priority: 0.7 },
  { path: "/guides", priority: 0.7 },
  { path: "/faq", priority: 0.6 },
  { path: "/contact", priority: 0.8 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // A fixed date, not build time: Google ignores lastmod when it changes on every deploy.
  const lastModified = new Date(contentUpdated);
  const [slugs, guides] = await Promise.all([getCourseSlugs(), getGuides()]);

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteConfig.url}${route.path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: route.priority,
    })),
    // Course pages carry the commercial keywords, so they rank above 0.7.
    ...slugs.map((slug) => ({
      url: `${siteConfig.url}/courses/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...guides.map(({ slug }) => ({
      url: `${siteConfig.url}/guides/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
