import { Briefcase, Star } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { MotionCard } from "@/components/ui/MotionCard";
import { cn } from "@/lib/utils";
import type { Review } from "@/types";

interface ReviewCardProps {
  review: Review;
  index?: number;
}

export function ReviewCard({ review, index = 0 }: ReviewCardProps) {
  return (
    <MotionCard index={index}>
      <article className="flex h-full flex-col rounded-3xl border border-line bg-card p-7 shadow-[var(--shadow-soft)] transition-colors duration-500 group-hover:border-gold-500/70">
        <div className="flex items-center justify-between gap-4">
          <div
            className="flex items-center gap-0.5"
            role="img"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, starIndex) => (
              <Star
                key={starIndex}
                aria-hidden
                className={cn(
                  "h-4 w-4",
                  starIndex < review.rating
                    ? "fill-amber-400 text-amber-400"
                    : "fill-track text-mist",
                )}
              />
            ))}
          </div>
          <span className="text-xs font-medium text-soft">Google Review</span>
        </div>

        <p className="mt-5 flex-1 text-[0.95rem] leading-relaxed text-mist">
          &ldquo;{review.text}&rdquo;
        </p>

        <div className="mt-6 border-t border-hair pt-4">
          <p className="font-display text-sm font-extrabold text-fg">{review.name}</p>
          {review.context ? (
            <p className="mt-0.5 text-xs text-soft">{review.context}</p>
          ) : null}
          {review.company ? (
            <Badge tone="brand" className="mt-3">
              <Briefcase className="h-3 w-3" aria-hidden />
              Now at {review.company}
            </Badge>
          ) : null}
        </div>
      </article>
    </MotionCard>
  );
}
