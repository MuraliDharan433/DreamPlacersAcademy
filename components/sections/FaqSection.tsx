import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import type { Faq } from "@/types";

interface FaqSectionProps {
  faqs: Faq[];
  showContactLink?: boolean;
}

export function FaqSection({ faqs, showContactLink = true }: FaqSectionProps) {
  return (
    <Section id="faq">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title="Questions worth asking before you enrol" highlight="before you enrol"
              description="If something is not covered here, ask us directly. We would rather answer it now than have you find out later."
            />
            {showContactLink ? (
              <Reveal delay={0.15} className="mt-8">
                <Button href="/contact" variant="secondary">
                  Talk to a counsellor
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Button>
              </Reveal>
            ) : null}
          </div>

          <FaqAccordion faqs={faqs} />
        </div>
      </Container>
    </Section>
  );
}
