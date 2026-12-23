import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Course } from "@/types";

interface CourseCompareProps {
  courses: Course[];
}

/** Every course on one screen, for the visitor deciding between two or three. */
export function CourseCompare({ courses }: CourseCompareProps) {
  return (
    <Section tone="muted" id="compare">
      <Container>
        <SectionHeading
          eyebrow="Side By Side"
          title="Compare all courses" highlight="all courses"
          description="How long each one takes, where it starts, and the jobs it prepares you to apply for."
        />

        <Reveal className="mt-12">
          <div className="overflow-hidden rounded-3xl border border-line bg-card shadow-[var(--shadow-soft)]">
            <table className="w-full text-left text-sm">
              <thead className="bg-card text-soft">
                <tr>
                  <th scope="col" className="px-5 py-4 font-medium md:px-7">Course</th>
                  <th scope="col" className="px-5 py-4 font-medium">Duration</th>
                  <th scope="col" className="hidden px-5 py-4 font-medium sm:table-cell">Level</th>
                  <th scope="col" className="hidden px-5 py-4 font-medium md:table-cell">Jobs to apply for</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hair">
                {courses.map((course) => (
                  <tr key={course.id} className="transition-colors hover:bg-tint">
                    <th scope="row" className="px-5 py-2 font-semibold text-fg md:px-7">
                      <Link
                        href={`/courses/${course.slug}`}
                        className="flex min-h-11 items-center underline-offset-4 hover:text-accent hover:underline"
                      >
                        {course.title}
                      </Link>
                    </th>
                    <td className="whitespace-nowrap px-5 py-2 tabular-nums text-mist">
                      {course.duration}
                    </td>
                    <td className="hidden px-5 py-2 text-mist sm:table-cell">
                      {course.level}
                    </td>
                    <td className="hidden px-5 py-2 text-mist md:table-cell">
                      {course.careerRoles.slice(0, 2).join(", ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
