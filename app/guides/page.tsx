import { PageHeader } from "@/components/sections/PageHeader";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { GuideList } from "@/components/sections/GuideList";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getGuides } from "@/lib/api";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "IT Career Guides for Freshers",
  description:
    "Straight advice on choosing an IT course and institute in Chennai: what to check, which course suits a beginner, and front-end versus back-end.",
  path: "/guides",
});

export default async function GuidesPage() {
  const guides = await getGuides();

  return (
    <>
      <PageHeader
        eyebrow="Guides"
        title="Read this before you choose a course" highlight="before you choose"
        description="Short, plain advice for students and career changers. It is useful even if you decide to study somewhere else."
      />

      <Section size="compact" className="pt-0 md:pt-0">
        <Container>
          <GuideList guides={guides} headingLevel="h2" />
        </Container>
      </Section>

      <EnquirySection />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Guides", path: "/guides" },
            ]),
          ),
        }}
      />
    </>
  );
}
