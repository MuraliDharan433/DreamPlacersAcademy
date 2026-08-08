import { PageHeader } from "@/components/sections/PageHeader";
import { CoursesShowcase } from "@/components/sections/CoursesShowcase";
import { LearningJourney } from "@/components/sections/LearningJourney";
import { FaqSection } from "@/components/sections/FaqSection";
import { CallToAction } from "@/components/sections/CallToAction";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";
import { getCourses, getFaqs, getLearningJourney } from "@/lib/api";

export const metadata = createMetadata({
  title: "IT Courses with Placement Support in Chennai",
  description:
    "Job-oriented IT courses at Dream Placers Academy — Front-End (React/Angular/Next.js), Back-End, Full-Stack, UI/Mobile/API/Database Testing (Manual & Automation), DevOps/AWS, Data Analyst, AI & Machine Learning and UI/UX Design, each with hands-on projects and placement support.",
  path: "/courses",
});

export default async function CoursesPage() {
  const [courses, faqs, journey] = await Promise.all([
    getCourses(),
    getFaqs(),
    getLearningJourney(),
  ]);

  const courseFaqs = faqs.filter((faq) => faq.category === "Courses");

  return (
    <>
      <PageHeader
        eyebrow="Find a Course"
        title="Courses built around the job you want"
        description="Eleven job-oriented programmes, each taught by trainers with real industry experience and built around hands-on, real-time project work. Not sure which one fits? Message us and we will help you choose honestly."
      />

      <CoursesShowcase
        courses={courses}
        showViewAll={false}
        eyebrow="All Courses"
        title="Our Programmes"
        description="Every course includes practical project work, resume preparation and mock interviews as part of our placement support."
      />

      <LearningJourney steps={journey} />
      <FaqSection faqs={courseFaqs} />
      <CallToAction />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Courses", path: "/courses" },
            ]),
          ),
        }}
      />
    </>
  );
}
