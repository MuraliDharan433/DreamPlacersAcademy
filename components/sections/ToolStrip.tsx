import { Container } from "@/components/ui/Container";
import type { Course } from "@/types";

interface ToolStripProps {
  courses: Pick<Course, "technologies">[];
}

/**
 * Slow-moving strip of every tool named in the course data. The list renders
 * twice so the CSS animation (translateX -50%) loops without a visible seam;
 * the second copy is hidden from assistive tech.
 */
export function ToolStrip({ courses }: ToolStripProps) {
  const tools = [...new Set(courses.flatMap((course) => course.technologies))];

  return (
    <section aria-label="Tools you will work with" className="bg-white pb-16 md:pb-24">
      <Container>
        <p className="text-center text-sm text-slate-500">
          Tools you will work with, across our {courses.length} courses
        </p>
      </Container>

      <div className="group mt-7 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused]">
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              aria-hidden={duplicate || undefined}
              className="flex shrink-0 items-center gap-12 pr-12"
            >
              {tools.map((tool) => (
                <li
                  key={tool}
                  className="whitespace-nowrap font-display text-xl font-semibold tracking-tight text-slate-400 transition-colors duration-300 hover:text-brand-600 md:text-2xl"
                >
                  {tool}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
