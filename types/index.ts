import type { LucideIcon } from "lucide-react";

/** Shape of every entity coming from the (future) REST API. */
export interface Entity {
  id: string;
}

export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";
export type CourseMode = "Classroom" | "Online" | "Hybrid";

export interface CourseModule {
  title: string;
  topics: string[];
}

/** A capstone or portfolio build the student completes during the course. */
export interface CourseProject {
  title: string;
  description: string;
  stack: string[];
}

export interface Course extends Entity {
  slug: string;
  title: string;
  /** Short card description. */
  tagline: string;
  /** Long-form intro used on the course detail page. */
  description: string;
  duration: string;
  level: CourseLevel;
  mode: CourseMode;
  image: string;
  technologies: string[];
  highlights: string[];
  outcomes: string[];
  curriculum: CourseModule[];
  /** Who the course suits — the most common pre-enrolment question. */
  whoIsThisFor: string[];
  prerequisites: string[];
  /** Job titles the course prepares you to apply for. */
  careerRoles: string[];
  projects: CourseProject[];
  featured: boolean;
  category: string;
}

export interface Faq extends Entity {
  question: string;
  answer: string;
  category: string;
}

/** Icon-bearing content is keyed by name so it can survive a JSON API round-trip. */
export type IconName =
  | "code"
  | "users"
  | "briefcase"
  | "messageSquare"
  | "compass"
  | "shieldCheck"
  | "rocket"
  | "graduationCap"
  | "rupee"
  | "binoculars"
  | "lightbulb"
  | "target";

export interface Feature extends Entity {
  icon: IconName;
  title: string;
  description: string;
}

/** Vision / Mission / Goals — same shape as Feature, different section. */
export type Pillar = Feature;

export interface JourneyStep extends Entity {
  step: number;
  title: string;
  description: string;
  duration: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  url: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  email: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    /** Optional — omitted until confirmed, rather than guessed. */
    pincode?: string;
  };
  hours: string;
  socials: { label: string; href: string }[];
}

export type IconMap = Record<IconName, LucideIcon>;
