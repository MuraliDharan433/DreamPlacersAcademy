import {
  getFeaturedCourses,
  getFaqs,
  getHiringPartners,
  getLearningJourney,
  getPlacementStats,
  getStudentProjects,
  getTestimonials,
  getTrainers,
  getWhyChooseUs,
} from "@/lib/api";

import { Hero } from "@/components/sections/Hero";
import { HiringPartners } from "@/components/sections/HiringPartners";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CoursesShowcase } from "@/components/sections/CoursesShowcase";
import { LearningJourney } from "@/components/sections/LearningJourney";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { PlacementStats } from "@/components/sections/PlacementStats";
import { Testimonials } from "@/components/sections/Testimonials";
import { Trainers } from "@/components/sections/Trainers";
import { FaqSection } from "@/components/sections/FaqSection";
import { CallToAction } from "@/components/sections/CallToAction";

export default async function HomePage() {
  const [
    features,
    courses,
    journey,
    projects,
    stats,
    partners,
    testimonials,
    trainers,
    faqs,
  ] = await Promise.all([
    getWhyChooseUs(),
    getFeaturedCourses(),
    getLearningJourney(),
    getStudentProjects(),
    getPlacementStats(),
    getHiringPartners(),
    getTestimonials(),
    getTrainers(),
    getFaqs(),
  ]);

  return (
    <>
      <Hero />
      <HiringPartners partners={partners.slice(0, 8)} />
      <WhyChooseUs features={features} />
      <CoursesShowcase courses={courses} />
      <LearningJourney steps={journey} />
      <ProjectsShowcase projects={projects.slice(0, 3)} tone="muted" />
      <PlacementStats stats={stats} />
      <Testimonials testimonials={testimonials} />
      <Trainers trainers={trainers.slice(0, 3)} />
      <FaqSection faqs={faqs.slice(0, 6)} />
      <CallToAction />
    </>
  );
}
