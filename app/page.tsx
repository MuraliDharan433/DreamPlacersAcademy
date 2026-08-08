import {
  getFeaturedCourses,
  getFaqs,
  getLearningJourney,
  getPlacements,
  getReviews,
  getWhyChooseUs,
} from "@/lib/api";
import { trustStats } from "@/data/stats";
import { hiringPartners } from "@/data/hiringPartners";

import { Hero } from "@/components/sections/Hero";
import { TrustStats } from "@/components/sections/TrustStats";
import { HiringPartners } from "@/components/sections/HiringPartners";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { LearningJourney } from "@/components/sections/LearningJourney";
import { CoursesShowcase } from "@/components/sections/CoursesShowcase";
import { PlacementsPreview } from "@/components/sections/PlacementsPreview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ReviewsPreview } from "@/components/sections/ReviewsPreview";
import { ServiceAreas } from "@/components/sections/ServiceAreas";
import { FaqSection } from "@/components/sections/FaqSection";
import { CallToAction } from "@/components/sections/CallToAction";

export default async function HomePage() {
  const [courses, journey, features, faqs, placements, reviews] =
    await Promise.all([
      getFeaturedCourses(),
      getLearningJourney(),
      getWhyChooseUs(),
      getFaqs(),
      getPlacements(),
      getReviews(),
    ]);

  return (
    <>
      <Hero />
      <TrustStats stats={trustStats} />
      <HiringPartners companies={hiringPartners} />
      <AboutIntro />
      <LearningJourney steps={journey} />
      <CoursesShowcase courses={courses} />
      <PlacementsPreview placements={placements} />
      <WhyChooseUs features={features} />
      <ReviewsPreview reviews={reviews} />
      <ServiceAreas />
      <FaqSection faqs={faqs.slice(0, 6)} />
      <CallToAction />
    </>
  );
}
