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

/**
 * A named specialisation within a course — e.g. React / Angular / Next.js
 * inside Front-End Development. Students pick one to focus their project
 * work on; the shared curriculum stays common across tracks.
 */
export interface CourseTrack {
  name: string;
  description: string;
  topics: string[];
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
  /** Optional specialisations offered within this course. */
  tracks?: CourseTrack[];
  /** Who the course suits — the most common pre-enrolment question. */
  whoIsThisFor: string[];
  prerequisites: string[];
  /** Job titles the course prepares you to apply for. */
  careerRoles: string[];
  projects: CourseProject[];
  featured: boolean;
  category: string;
}

/** A single student placement outcome shown on the Placements page. */
export interface Placement extends Entity {
  studentName: string;
  company: string;
  role: string;
  /** Annual package, formatted for display, e.g. "₹4.2 LPA". */
  package: string;
  courseSlug: string;
  courseTitle: string;
  /** e.g. "2026" or "Jan 2026". */
  batch: string;
  photo?: string;
}

/** A customer review, shown on the Placements page. */
export interface Review extends Entity {
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** e.g. "Full-Stack Development, 2026 batch" — optional context line. */
  context?: string;
  /** Company the reviewer joined after training, if known and placed. */
  company?: string;
  /** ISO date the review was posted, if known. */
  date?: string;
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
  | "target"
  | "clock"
  | "wallet";

export interface Feature extends Entity {
  icon: IconName;
  title: string;
  description: string;
}

/** Vision / Mission / Goals — same shape as Feature, different section. */
export type Pillar = Feature;

/** A question to ask before enrolling, our answer, and where to check it. */
export interface EnrolmentCheck extends Entity {
  question: string;
  answer: string;
  link: NavLink;
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

/** An advice article under /guides. */
export interface Guide extends Entity {
  slug: string;
  title: string;
  /** Meta description and list summary. Keep under 160 characters. */
  description: string;
  intro: string;
  sections: GuideSection[];
  courseSlugs: string[];
}

export interface PlacementStep extends Entity {
  title: string;
  description: string;
}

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
  /** Map pin, from the Google Maps embed. */
  geo: { latitude: number; longitude: number };
  /** Content attribute of the Search Console HTML-tag verification, once issued. */
  googleSiteVerification?: string;
  socials: { label: string; href: string }[];
}

export type IconMap = Record<IconName, LucideIcon>;
