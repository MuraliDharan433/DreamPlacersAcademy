import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ReviewCard } from "@/components/cards/ReviewCard";
import type { Review } from "@/types";

interface ReviewsPreviewProps {
  reviews: Review[];
}

/** Homepage teaser for the Google reviews shown in full on the Placements page. */
export function ReviewsPreview({ reviews }: ReviewsPreviewProps) {
  if (reviews.length === 0) return null;

  return (
    <Section>
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Student Reviews"
            title="What students say about us"
            description="Shared here as written, from students who trained with us."
          />
          <Reveal delay={0.15} className="shrink-0">
            <Button href="/placements" variant="secondary">
              Read all reviews
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.slice(0, 3).map((review, index) => (
            <li key={review.id}>
              <ReviewCard review={review} index={index} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
