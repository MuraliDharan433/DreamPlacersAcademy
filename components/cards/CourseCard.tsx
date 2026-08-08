import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Signal } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { MotionCard } from "@/components/ui/MotionCard";
import { getCourseTheme } from "@/lib/courseTheme";
import { cn } from "@/lib/utils";
import type { Course } from "@/types";

interface CourseCardProps {
  course: Course;
  index?: number;
  /** Above-the-fold cards skip lazy loading to protect LCP. */
  priority?: boolean;
}

export function CourseCard({ course, index = 0, priority = false }: CourseCardProps) {
  const theme = getCourseTheme(course.category);
  const chips = course.technologies.slice(0, 2);

  return (
    <MotionCard index={index}>
      <article className="relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[var(--shadow-soft)] transition-colors duration-500 group-hover:border-brand-200 focus-within:ring-2 focus-within:ring-brand-600 focus-within:ring-offset-2">
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-50">
          <Image
            src={course.image}
            alt={`${course.title} course at Dream Placers Academy`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />

          <span
            className={cn(
              "absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-2xl shadow-[var(--shadow-soft)]",
              theme.iconBadge,
            )}
          >
            <theme.icon className="h-5 w-5" aria-hidden />
          </span>

          <ul className="absolute left-4 top-16 flex flex-col gap-2">
            {chips.map((tech) => (
              <li
                key={tech}
                className="flex items-center gap-2 rounded-lg border border-white bg-white/95 py-1.5 pl-1.5 pr-3 text-xs font-medium text-slate-700 shadow-[var(--shadow-soft)] backdrop-blur-sm"
              >
                <span
                  className={cn(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[0.65rem] font-bold",
                    theme.iconBadge,
                  )}
                >
                  {tech.charAt(0).toUpperCase()}
                </span>
                {tech}
              </li>
            ))}
          </ul>

          <span className="absolute bottom-4 right-4 rounded-full border border-white bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-[var(--shadow-soft)] backdrop-blur-sm">
            {course.level}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6 md:p-7">
          <div className="flex items-start justify-between gap-4">
            <span
              className={cn(
                "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium tracking-tight",
                theme.badge,
              )}
            >
              {course.category}
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all duration-500 group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </span>
          </div>

          <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink">
            {course.title}
          </h3>
          <p className="mt-3 text-[0.925rem] leading-relaxed text-slate-600">
            {course.tagline}
          </p>

          <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              <dt className="sr-only">Duration</dt>
              <dd className="font-semibold text-ink">{course.duration}</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <Signal className="h-3.5 w-3.5" aria-hidden />
              <dt className="sr-only">Level</dt>
              <dd className="font-semibold text-ink">{course.level}</dd>
            </div>
          </dl>

          <ul className="mt-5 flex flex-wrap gap-2">
            {course.technologies.slice(0, 4).map((tech) => (
              <li key={tech}>
                <Badge className={theme.tag}>{tech}</Badge>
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
              className="text-sm font-semibold text-ink underline-offset-4 after:absolute after:inset-0 after:z-0 after:content-[''] hover:underline focus-visible:outline-none"
            >
              Learn more
              <span className="sr-only"> about {course.title}</span>
            </Link>
            {/* Sits above the stretched overlay so it stays independently clickable. */}
            <Link
              href={`/contact?course=${course.slug}`}
              className={cn(
                "relative z-10 text-sm font-semibold underline-offset-4 hover:underline",
                theme.link,
              )}
            >
              Enquire
              <span className="sr-only"> about {course.title}</span>
            </Link>
          </div>
        </div>

        <span
          aria-hidden
          className={cn(
            "absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r",
            theme.accent,
          )}
        />
      </article>
    </MotionCard>
  );
}
