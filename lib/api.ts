import { courses } from "@/data/courses";
import { faqs } from "@/data/faqs";
import { guides } from "@/data/guides";
import { learningJourney, pillars, whyChooseUs } from "@/data/features";
import { placements } from "@/data/placements";
import { reviews } from "@/data/reviews";
import { enrolmentChecks, placementSteps } from "@/data/trust";
import type {
  Course,
  EnrolmentCheck,
  Faq,
  Feature,
  Guide,
  JourneyStep,
  Pillar,
  Placement,
  PlacementStep,
  Review,
} from "@/types";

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

/**
 * Courses to suggest alongside `slug`. Same-category courses first, then
 * anything else, so the list is always full even for a lone category.
 */
export async function getRelatedCourses(
  slug: string,
  limit = 3,
): Promise<Course[]> {
  const all = await getCourses();
  const current = all.find((course) => course.slug === slug);
  if (!current) return [];

  const others = all.filter((course) => course.slug !== slug);
  const sameCategory = others.filter(
    (course) => course.category === current.category,
  );
  const rest = others.filter((course) => course.category !== current.category);

  return [...sameCategory, ...rest].slice(0, limit);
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

export async function getPlacements(): Promise<Placement[]> {
  return resolve(placements);
}

export async function getReviews(): Promise<Review[]> {
  return resolve(reviews);
}

export async function getEnrolmentChecks(): Promise<EnrolmentCheck[]> {
  return resolve(enrolmentChecks);
}

export async function getPlacementSteps(): Promise<PlacementStep[]> {
  return resolve(placementSteps);
}

export async function getGuides(): Promise<Guide[]> {
  return resolve(guides);
}

export async function getGuideBySlug(slug: string): Promise<Guide | null> {
  const all = await getGuides();
  return all.find((guide) => guide.slug === slug) ?? null;
}
