import { Briefcase, IndianRupee } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { MotionCard } from "@/components/ui/MotionCard";
import type { Placement } from "@/types";

interface PlacementCardProps {
  placement: Placement;
  index?: number;
}

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function PlacementCard({ placement, index = 0 }: PlacementCardProps) {
  return (
    <MotionCard index={index}>
      <article className="flex h-full flex-col rounded-3xl border border-line bg-card p-7 shadow-[var(--shadow-soft)] transition-colors duration-500 group-hover:border-gold-500/70">
        <div className="flex items-center gap-4">
          <span
            aria-hidden
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-tint font-display text-sm font-extrabold text-accent"
          >
            {initials(placement.studentName)}
          </span>
          <div className="min-w-0">
            <h3 className="truncate font-display text-base font-extrabold text-fg">
              {placement.studentName}
            </h3>
            <p className="truncate text-sm text-soft">{placement.role}</p>
          </div>
        </div>

        <dl className="mt-6 flex flex-col gap-3 border-t border-hair pt-5">
          <div className="flex items-center gap-2.5 text-sm text-mist">
            <Briefcase className="h-4 w-4 shrink-0 text-accent" aria-hidden />
            <dt className="sr-only">Company</dt>
            <dd className="truncate font-medium text-fg">{placement.company}</dd>
          </div>
          <div className="flex items-center gap-2.5 text-sm text-mist">
            <IndianRupee className="h-4 w-4 shrink-0 text-accent" aria-hidden />
            <dt className="sr-only">Package</dt>
            <dd className="font-medium text-fg">{placement.package}</dd>
          </div>
        </dl>

        <div className="mt-5 flex flex-wrap items-center gap-2 pt-1">
          <Badge tone="brand">{placement.courseTitle}</Badge>
          <Badge>{placement.batch}</Badge>
        </div>
      </article>
    </MotionCard>
  );
}
