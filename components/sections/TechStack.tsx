import { Code2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

interface TechStackProps {
  technologies: string[];
}

/**
 * A more prominent tech showcase than the small badges under the hero —
 * gives visitors a concrete, scannable answer to "what will I actually
 * learn to use", which the tiny header chips don't communicate well.
 */
export function TechStack({ technologies }: TechStackProps) {
  return (
    <div>
      <SectionHeading
        eyebrow="Tools & Technologies"
        title="What you'll actually work with" highlight="actually work with"
        description="The same tools working professionals use day to day on the job — not simplified classroom versions."
      />

      <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {technologies.map((tech, index) => (
          <li key={tech}>
            <Reveal delay={Math.min(index * 0.05, 0.3)}>
              <div className="flex items-center gap-3 rounded-2xl border border-line bg-card px-5 py-4 shadow-[var(--shadow-soft)] transition-colors duration-300 hover:border-gold-500/70">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tint text-accent">
                  <Code2 className="h-4 w-4" aria-hidden />
                </span>
                <span className="truncate text-sm font-semibold text-fg">
                  {tech}
                </span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
