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
      <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-[var(--shadow-soft)] transition-colors duration-500 group-hover:border-brand-200">
        <div className="flex items-center gap-4">
          <span
            aria-hidden
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-100 font-display text-sm font-semibold text-brand-700"
          >
            {initials(placement.studentName)}
          </span>
          <div className="min-w-0">
            <h3 className="truncate font-display text-base font-semibold tracking-tight text-ink">
              {placement.studentName}
            </h3>
            <p className="truncate text-sm text-slate-500">{placement.role}</p>
          </div>
        </div>

        <dl className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5">
          <div className="flex items-center gap-2.5 text-sm text-slate-600">
            <Briefcase className="h-4 w-4 shrink-0 text-brand-600" aria-hidden />
            <dt className="sr-only">Company</dt>
            <dd className="truncate font-medium text-ink">{placement.company}</dd>
          </div>
          <div className="flex items-center gap-2.5 text-sm text-slate-600">
            <IndianRupee className="h-4 w-4 shrink-0 text-brand-600" aria-hidden />
            <dt className="sr-only">Package</dt>
            <dd className="font-medium text-ink">{placement.package}</dd>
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
