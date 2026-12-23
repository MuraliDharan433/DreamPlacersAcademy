import { PageHeader } from "@/components/sections/PageHeader";
import { CoursesShowcase } from "@/components/sections/CoursesShowcase";
import { LearningJourney } from "@/components/sections/LearningJourney";
import { FaqSection } from "@/components/sections/FaqSection";
import { CourseCompare } from "@/components/sections/CourseCompare";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { breadcrumbJsonLd, courseListJsonLd, createMetadata } from "@/lib/seo";
import { getCourses, getFaqs, getLearningJourney } from "@/lib/api";

export const metadata = createMetadata({
  title: "IT Courses with Placement Support in Chennai",
  description:
    "Compare 11 IT courses in Chennai: full-stack, front-end, testing, DevOps, data analyst, AI and UI/UX. See duration, syllabus, projects and job roles.",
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
        title="Courses built around the job you want" highlight="the job you want"
        description="Eleven courses, from two months to six. Each page shows the syllabus, the projects you will build and the jobs you can apply for afterwards."
      />

      <CoursesShowcase
        courses={courses}
        showViewAll={false}
        eyebrow="All Courses"
        title="Our Programmes"
        description="Every course includes practical project work, resume preparation and mock interviews as part of our placement support."
      />

      <CourseCompare courses={courses} />
      <LearningJourney steps={journey} />
      <FaqSection faqs={courseFaqs} />
      <EnquirySection />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            courseListJsonLd(courses),
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Courses", path: "/courses" },
            ]),
          ]),
        }}
      />
    </>
  );
}
