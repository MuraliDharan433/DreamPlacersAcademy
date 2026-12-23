import { BarChart3, Bug, Cloud, Code2, PenTool, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  "Web Development": Code2,
  "Quality Engineering": Bug,
  "Cloud & Infrastructure": Cloud,
  "Data & Analytics": BarChart3,
  Design: PenTool,
};

/** Icon for a course's category. Every category shares the one gold theme. */
export function getCourseIcon(category: string): LucideIcon {
  return icons[category] ?? Code2;
}

/**
 * Artwork for a course: one 16:9 SVG per slug in the brand colours. Adding a
 * course means adding its file here too.
 */
export function getCourseImage(slug: string): string {
  return `/assets/Images/courses/${slug}.svg`;
}
