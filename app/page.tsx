import {
  getCourses,
  getEnrolmentChecks,
  getFeaturedCourses,
  getFaqs,
  getGuides,
  getLearningJourney,
  getPlacements,
  getReviews,
  getWhyChooseUs,
} from "@/lib/api";
import { trustStats } from "@/data/stats";
import { hiringPartners } from "@/data/hiringPartners";

import { Hero } from "@/components/sections/Hero";
import { TrustStats } from "@/components/sections/TrustStats";
import { ToolStrip } from "@/components/sections/ToolStrip";
import { HiringPartners } from "@/components/sections/HiringPartners";
import { CourseFinder } from "@/components/sections/CourseFinder";
import { LearningJourney } from "@/components/sections/LearningJourney";
import { CoursesShowcase } from "@/components/sections/CoursesShowcase";
import { PlacementsPreview } from "@/components/sections/PlacementsPreview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { EnrolmentChecks } from "@/components/sections/EnrolmentChecks";
import { ReviewsPreview } from "@/components/sections/ReviewsPreview";
import { ServiceAreas } from "@/components/sections/ServiceAreas";
import { FaqSection } from "@/components/sections/FaqSection";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { GuidesPreview } from "@/components/sections/GuidesPreview";

export default async function HomePage() {
  const [
    allCourses,
    courses,
    journey,
    features,
    checks,
    faqs,
    placements,
    reviews,
    guides,
  ] = await Promise.all([
    getCourses(),
    getFeaturedCourses(),
    getLearningJourney(),
    getWhyChooseUs(),
    getEnrolmentChecks(),
    getFaqs(),
    getPlacements(),
    getReviews(),
    getGuides(),
  ]);

  return (
    <>
      <Hero />
      <TrustStats stats={trustStats} />
      <ToolStrip courses={allCourses} />
      <HiringPartners companies={hiringPartners} />
      <CourseFinder
        courses={allCourses.map(
          ({ slug, title, duration, level, careerRoles }) => ({
            slug,
            title,
            duration,
            level,
            careerRoles,
          }),
        )}
      />
      <CoursesShowcase courses={courses} />
      <WhyChooseUs features={features} />
      <EnrolmentChecks checks={checks} />
      <LearningJourney steps={journey} />
      <PlacementsPreview placements={placements} />
      <ReviewsPreview reviews={reviews} />
      <ServiceAreas />
      <FaqSection faqs={faqs.slice(0, 6)} />
      <GuidesPreview guides={guides} />
      <EnquirySection />
    </>
  );
}
