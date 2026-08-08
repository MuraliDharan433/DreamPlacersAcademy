import { BarChart3, Bug, Cloud, Code2, PenTool, type LucideIcon } from "lucide-react";

export interface CourseTheme {
  icon: LucideIcon;
  /** Category badge pill. */
  badge: string;
  /** Small icon badge over the course image. */
  iconBadge: string;
  /** Tech tag pills below the description. */
  tag: string;
  /** "Enquire now" link colour. */
  link: string;
  /** Gradient accent bar along the card's bottom edge. */
  accent: string;
}

const themes: Record<string, CourseTheme> = {
  "Web Development": {
    icon: Code2,
    badge: "bg-violet-50 text-violet-700",
    iconBadge: "bg-violet-100 text-violet-600",
    tag: "bg-violet-50 text-violet-700",
    link: "text-violet-600",
    accent: "from-violet-500 to-fuchsia-500",
  },
  "Quality Engineering": {
    icon: Bug,
    badge: "bg-emerald-50 text-emerald-700",
    iconBadge: "bg-emerald-100 text-emerald-600",
    tag: "bg-emerald-50 text-emerald-700",
    link: "text-emerald-600",
    accent: "from-emerald-500 to-teal-500",
  },
  "Cloud & Infrastructure": {
    icon: Cloud,
    badge: "bg-blue-50 text-blue-700",
    iconBadge: "bg-blue-100 text-blue-600",
    tag: "bg-blue-50 text-blue-700",
    link: "text-blue-600",
    accent: "from-blue-500 to-cyan-500",
  },
  "Data & Analytics": {
    icon: BarChart3,
    badge: "bg-indigo-50 text-indigo-700",
    iconBadge: "bg-indigo-100 text-indigo-600",
    tag: "bg-indigo-50 text-indigo-700",
    link: "text-indigo-600",
    accent: "from-indigo-500 to-blue-500",
  },
  Design: {
    icon: PenTool,
    badge: "bg-pink-50 text-pink-700",
    iconBadge: "bg-pink-100 text-pink-600",
    tag: "bg-pink-50 text-pink-700",
    link: "text-pink-600",
    accent: "from-pink-500 to-rose-500",
  },
};

const fallbackTheme: CourseTheme = themes["Web Development"];

/** Colour theme for a course's category. Falls back to the Web Development palette for any unmapped category. */
export function getCourseTheme(category: string): CourseTheme {
  return themes[category] ?? fallbackTheme;
}
