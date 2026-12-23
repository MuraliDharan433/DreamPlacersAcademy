import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GuideList } from "@/components/sections/GuideList";
import type { Guide } from "@/types";

interface GuidesPreviewProps {
  guides: Guide[];
}

export function GuidesPreview({ guides }: GuidesPreviewProps) {
  return (
    <Section tone="muted" size="compact" id="guides">
      <Container>
        <SectionHeading eyebrow="Guides" title="Still deciding? Read these first" highlight="Read these first" />
        <div className="mt-10">
          <GuideList guides={guides} />
        </div>
      </Container>
    </Section>
  );
}
