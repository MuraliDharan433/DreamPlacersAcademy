import { Container } from "@/components/ui/Container";
import { MotionCard } from "@/components/ui/MotionCard";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { PlacementStep } from "@/types";

interface PlacementSupportProps {
  steps: PlacementStep[];
}

/** What "placement support" actually means here, step by step. */
export function PlacementSupport({ steps }: PlacementSupportProps) {
  return (
    <Section tone="muted" id="placement-support">
      <Container>
        <SectionHeading
          eyebrow="Placement Support"
          title="What we do to get you interview-ready" highlight="interview-ready"
          description="Every course includes all four steps, at no extra charge."
        />

        <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.id}>
              <MotionCard index={index}>
                <article className="flex h-full flex-col rounded-3xl border border-line bg-card p-7 shadow-[var(--shadow-soft)]">
                  <span
                    aria-hidden
                    className="font-display text-4xl font-extrabold text-accent transition-colors duration-500 group-hover:text-accent"
                  >
                    {index + 1}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-extrabold text-fg">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-mist">
                    {step.description}
                  </p>
                </article>
              </MotionCard>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
