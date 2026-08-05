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
          eyebrow="What We Stand For"
          align="center"
          title="Why Choose Us"
          description="At Dream Placers Academy, we are committed to transforming your career with expert-led training and hands-on learning. Our courses equip you with the latest industry skills, practical knowledge, and real-world experience — with personalised guidance and a focus on placement readiness."
          className="mx-auto items-center text-center"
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
