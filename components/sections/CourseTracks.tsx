import { Layers } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionCard } from "@/components/ui/MotionCard";
import { cn } from "@/lib/utils";
import type { CourseTrack } from "@/types";

interface CourseTracksProps {
  tracks: CourseTrack[];
}

/**
 * Shown on courses that bundle several distinct specialisations under one
 * curriculum (e.g. React / Angular / Next.js inside Front-End Development,
 * or Manual / Automation inside a testing course), so a visitor understands
 * these are separate tracks rather than one thing.
 */
const trackCountWord: Record<number, string> = {
  2: "Two",
  3: "Three",
  4: "Four",
};

/** Tailwind needs literal class names — can't interpolate `grid-cols-${n}`. */
const trackGridCols: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-2 lg:grid-cols-4",
};

export function CourseTracks({ tracks }: CourseTracksProps) {
  const countWord = trackCountWord[tracks.length] ?? String(tracks.length);

  return (
    <div>
      <SectionHeading
        eyebrow="Choose Your Track"
        title={`${countWord} specialisations, one course`}
        description="Shared foundations, then you pick one track to go deep on. Not sure which fits? Ask us before you enrol."
      />

      <ul className={cn("mt-12 grid gap-6", trackGridCols[tracks.length] ?? "md:grid-cols-3")}>
        {tracks.map((track, index) => (
          <li key={track.name}>
            <MotionCard index={index}>
              <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-[var(--shadow-soft)] transition-colors duration-500 group-hover:border-brand-200">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-500 group-hover:bg-brand-600 group-hover:text-white">
                  <Layers className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-ink">
                  {track.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {track.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2 pt-1">
                  {track.topics.map((topic) => (
                    <li key={topic}>
                      <Badge>{topic}</Badge>
                    </li>
                  ))}
                </ul>
              </article>
            </MotionCard>
          </li>
        ))}
      </ul>
    </div>
  );
}
