import { FolderGit2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { MotionCard } from "@/components/ui/MotionCard";
import type { CourseProject } from "@/types";

interface CourseProjectCardProps {
  project: CourseProject;
  index: number;
}

export function CourseProjectCard({ project, index }: CourseProjectCardProps) {
  return (
    <MotionCard index={index}>
      <article className="flex h-full flex-col rounded-3xl border border-line bg-card p-7 shadow-[var(--shadow-soft)] transition-colors duration-500 group-hover:border-gold-500/70 md:p-8">
        <div className="flex items-center justify-between gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-tint text-accent transition-colors duration-500 group-hover:bg-gold-500 group-hover:text-midnight">
            <FolderGit2 className="h-5 w-5" aria-hidden />
          </span>
          <span className="font-display text-sm font-extrabold text-mist">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <Badge tone="brand" className="mt-5 w-fit">
          Real-Time Project
        </Badge>

        <h3 className="mt-4 font-display text-lg font-extrabold text-fg">
          {project.title}
        </h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-mist">
          {project.description}
        </p>

        <ul className="mt-auto flex flex-wrap gap-2 pt-6">
          {project.stack.map((tech) => (
            <li key={tech}>
              <Badge>{tech}</Badge>
            </li>
          ))}
        </ul>
      </article>
    </MotionCard>
  );
}
