import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Signal } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { MotionCard } from "@/components/ui/MotionCard";
import { getCourseIcon, getCourseImage } from "@/lib/courseTheme";
import type { Course } from "@/types";

interface CourseCardProps {
  course: Course;
  index?: number;
}

export function CourseCard({ course, index = 0 }: CourseCardProps) {
  const Icon = getCourseIcon(course.category);

  return (
    <MotionCard index={index}>
      <article className="relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[1.75rem] border border-line bg-card transition-colors duration-500 group-hover:border-gold-500 focus-within:ring-2 focus-within:ring-gold-500 focus-within:ring-offset-2 focus-within:ring-offset-midnight">
        <div className="relative aspect-[16/9] overflow-hidden bg-panel">
          <Image
            src={getCourseImage(course.slug)}
            alt={`${course.title} course at Dream Placers Academy`}
            fill
            unoptimized
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
          />
        </div>

        <div className="flex flex-1 flex-col p-6 md:p-7">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-accent">
              <Icon className="h-4 w-4" aria-hidden />
              {course.category}
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-accent transition-all duration-500 group-hover:bg-gold-500 group-hover:text-midnight">
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </span>
          </div>

          <h3 className="mt-4 font-display text-2xl font-extrabold text-fg">
            {course.title}
          </h3>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-mist">
            {course.tagline}
          </p>

          <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-hair pt-4 text-sm text-mist">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-accent" aria-hidden />
              <dt className="sr-only">Duration</dt>
              <dd className="font-semibold text-fg">{course.duration}</dd>
            </div>
            <div className="flex items-center gap-2">
              <Signal className="h-4 w-4 text-accent" aria-hidden />
              <dt className="sr-only">Level</dt>
              <dd className="font-semibold text-fg">{course.level}</dd>
            </div>
          </dl>

          <ul className="mt-5 flex flex-wrap gap-2">
            {course.technologies.slice(0, 4).map((tech) => (
              <li key={tech}>
                <Badge>{tech}</Badge>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-center gap-5 pt-6">
            {/*
              Stretched link: `after:absolute after:inset-0` grows this single
              anchor to cover the whole card, so clicking anywhere opens the
              course. Keeps one focusable link per card and avoids nesting
              anchors, which is invalid HTML.
            */}
            <Link
              href={`/courses/${course.slug}`}
              className="text-sm font-bold text-fg underline-offset-4 after:absolute after:inset-0 after:z-0 after:content-[''] hover:underline focus-visible:outline-none"
            >
              See the syllabus
              <span className="sr-only"> for {course.title}</span>
            </Link>
            {/* Sits above the stretched overlay so it stays independently clickable. */}
            <Link
              href={`/contact?course=${course.slug}`}
              className="relative z-10 text-sm font-bold text-accent underline-offset-4 hover:underline"
            >
              Enquire
              <span className="sr-only"> about {course.title}</span>
            </Link>
          </div>
        </div>
      </article>
    </MotionCard>
  );
}
