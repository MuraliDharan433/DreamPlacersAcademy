import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PlacementCard } from "@/components/cards/PlacementCard";
import type { Placement } from "@/types";

interface PlacementsPreviewProps {
  placements: Placement[];
}

/** Homepage teaser for the full Placements page — recent outcomes, not the whole list. */
export function PlacementsPreview({ placements }: PlacementsPreviewProps) {
  if (placements.length === 0) return null;

  return (
    <Section tone="muted">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Placement Success"
            title="Recently placed students"
            description="A few of the students who trained with us and are now working. See the full list, packages and student reviews on our Placements page."
          />
          <Reveal delay={0.15} className="shrink-0">
            <Button href="/placements" variant="secondary">
              View all placements
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {placements.slice(0, 3).map((placement, index) => (
            <li key={placement.id}>
              <PlacementCard placement={placement} index={index} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
