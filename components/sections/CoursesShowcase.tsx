import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CourseCard } from "@/components/cards/CourseCard";
import type { Course } from "@/types";

interface CoursesShowcaseProps {
  courses: Course[];
  eyebrow?: string;
  title?: string;
  highlight?: string;
  description?: string;
  showViewAll?: boolean;
}

export function CoursesShowcase({
  courses,
  eyebrow = "Find a Course",
  title = "Three good places to start",
  highlight = "places to start",
  description = "One in development, one in testing, one in data. Every course is taught through projects, by trainers with industry experience.",
  showViewAll = true,
}: CoursesShowcaseProps) {
  return (
    <Section id="courses">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            highlight={highlight}
            description={description}
          />
          {showViewAll ? (
            <Reveal delay={0.15} className="shrink-0">
              <Button href="/courses" variant="secondary">
                View all courses
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            </Reveal>
          ) : null}
        </div>

        <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, index) => (
            <li key={course.id}>
              <CourseCard course={course} index={index} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
