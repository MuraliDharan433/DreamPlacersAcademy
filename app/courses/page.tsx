import { PageHeader } from "@/components/sections/PageHeader";
import { CoursesShowcase } from "@/components/sections/CoursesShowcase";
import { FaqSection } from "@/components/sections/FaqSection";
import { CallToAction } from "@/components/sections/CallToAction";
import { createMetadata } from "@/lib/seo";
import { getCourses, getFaqs } from "@/lib/api";

export const metadata = createMetadata({
  title: "Courses",
  description:
    "Full stack, data science, cloud, Java, testing and design programmes — each ending in a portfolio, mock interviews and placement support.",
  path: "/courses",
});

export default async function CoursesPage() {
  const [courses, faqs] = await Promise.all([getCourses(), getFaqs()]);
  const courseFaqs = faqs.filter((faq) => faq.category === "Courses");

  return (
    <>
      <PageHeader
        eyebrow="Programs"
        title="Six programmes, each aimed at a specific role"
        description="We do not run a general IT course. Every programme maps to job descriptions our hiring partners are actively filling, and the syllabus is revised each quarter against them."
      />

      <CoursesShowcase
        courses={courses}
        showViewAll={false}
        eyebrow="All Courses"
        title="Choose the track that matches where you want to work"
        description="Not sure which one fits? A counselling call will map your background against realistic roles before you commit to anything."
      />

      <FaqSection faqs={courseFaqs} />
      <CallToAction />
    </>
  );
}
