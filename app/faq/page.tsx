import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/sections/PageHeader";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CallToAction } from "@/components/sections/CallToAction";
import { createMetadata, faqJsonLd } from "@/lib/seo";
import { getFaqs } from "@/lib/api";

export const metadata = createMetadata({
  title: "Frequently Asked Questions",
  description:
    "Admissions, fees, batch timings, course format and placement support at Dream Placers Academy — answered plainly.",
  path: "/faq",
});

export default async function FaqPage() {
  const faqs = await getFaqs();
  const categories = Array.from(new Set(faqs.map((faq) => faq.category)));

  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Questions we get asked before every batch" highlight="before every batch"
        description="Grouped by topic and answered without marketing language. If your question is not here, call or WhatsApp us and ask it directly."
      />

      <Section size="compact">
        <Container>
          <div className="flex flex-col gap-16">
            {categories.map((category) => (
              <div key={category}>
                <h2 className="font-display text-2xl font-extrabold text-fg">
                  {category}
                </h2>
                <div className="mt-7">
                  <FaqAccordion
                    faqs={faqs.filter((faq) => faq.category === category)}
                  />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CallToAction
        title="Still deciding? Ask us anything"
        description="Message us on WhatsApp and our team will talk you through fees, batch timings and whether a course honestly fits your background."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd(faqs)),
        }}
      />
    </>
  );
}
