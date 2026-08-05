import {
  getCourses,
  getFaqs,
  getLearningJourney,
  getWhyChooseUs,
} from "@/lib/api";

import { Hero } from "@/components/sections/Hero";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { LearningJourney } from "@/components/sections/LearningJourney";
import { CoursesShowcase } from "@/components/sections/CoursesShowcase";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ServiceAreas } from "@/components/sections/ServiceAreas";
import { FaqSection } from "@/components/sections/FaqSection";
import { CallToAction } from "@/components/sections/CallToAction";

export default async function HomePage() {
  const [courses, journey, features, faqs] = await Promise.all([
    getCourses(),
    getLearningJourney(),
    getWhyChooseUs(),
    getFaqs(),
  ]);

  return (
    <>
      <Hero />
      <AboutIntro />
      <LearningJourney steps={journey} />
      <CoursesShowcase courses={courses} showViewAll={false} />
      <WhyChooseUs features={features} />
      <ServiceAreas />
      <FaqSection faqs={faqs.slice(0, 6)} />
      <CallToAction />
    </>
  );
}
