import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { getCourseSlugs } from "@/lib/api";

const staticRoutes = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.8 },
  { path: "/courses", priority: 0.9 },
  { path: "/placements", priority: 0.9 },
  { path: "/projects", priority: 0.7 },
  { path: "/testimonials", priority: 0.6 },
  { path: "/gallery", priority: 0.5 },
  { path: "/faq", priority: 0.6 },
  { path: "/contact", priority: 0.8 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const slugs = await getCourseSlugs();

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteConfig.url}${route.path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: route.priority,
    })),
    ...slugs.map((slug) => ({
      url: `${siteConfig.url}/courses/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
