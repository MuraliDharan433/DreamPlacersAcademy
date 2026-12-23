import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard } from "@/components/cards/FeatureCard";
import type { Feature } from "@/types";

interface WhyChooseUsProps {
  features: Feature[];
}

export function WhyChooseUs({ features }: WhyChooseUsProps) {
  return (
    <Section tone="muted" id="why-us">
      <Container>
        <SectionHeading
          eyebrow="Why Students Join"
          title="What you get when you study here" highlight="you get"
          description="The practical things that decide whether you finish a course and get something out of it."
        />

        <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <li key={feature.id}>
              <FeatureCard feature={feature} index={index} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
