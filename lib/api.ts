import { courses } from "@/data/courses";
import { faqs } from "@/data/faqs";
import { learningJourney, pillars, whyChooseUs } from "@/data/features";
import type { Course, Faq, Feature, JourneyStep, Pillar } from "@/types";

/**
 * Phase 1 data access layer.
 *
 * Every reader in the app goes through these async functions instead of
 * importing `data/*` directly. When the Node/Express API lands, only the
 * bodies here change — swap `resolve(...)` for `fetch(...)` and every page,
 * section and component keeps working untouched.
 */
async function resolve<T>(value: T): Promise<T> {
  return value;
}

export async function getCourses(): Promise<Course[]> {
  return resolve(courses);
}

export async function getFeaturedCourses(): Promise<Course[]> {
  const all = await getCourses();
  return all.filter((course) => course.featured);
}

export async function getCourseBySlug(slug: string): Promise<Course | null> {
  const all = await getCourses();
  return all.find((course) => course.slug === slug) ?? null;
}

export async function getCourseSlugs(): Promise<string[]> {
  const all = await getCourses();
  return all.map((course) => course.slug);
}

export async function getFaqs(): Promise<Faq[]> {
  return resolve(faqs);
}

export async function getWhyChooseUs(): Promise<Feature[]> {
  return resolve(whyChooseUs);
}

export async function getLearningJourney(): Promise<JourneyStep[]> {
  return resolve(learningJourney);
}

export async function getPillars(): Promise<Pillar[]> {
  return resolve(pillars);
}
