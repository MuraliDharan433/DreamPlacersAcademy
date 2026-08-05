import { PageHeader } from "@/components/sections/PageHeader";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { Pillars } from "@/components/sections/Pillars";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { LearningJourney } from "@/components/sections/LearningJourney";
import { CallToAction } from "@/components/sections/CallToAction";
import { Button } from "@/components/ui/Button";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";
import { getLearningJourney, getPillars, getWhyChooseUs } from "@/lib/api";
import { whatsappEnquiryHref } from "@/lib/utils";
import { MessageCircle } from "lucide-react";

export const metadata = createMetadata({
  title: "About Us",
  description:
    "Learn about Dream Placers Academy — a Chennai-based IT training institute committed to quality education, hands-on projects, and real placement support that helps students get hired.",
  path: "/about",
});

export default async function AboutPage() {
  const [pillars, features, journey] = await Promise.all([
    getPillars(),
    getWhyChooseUs(),
    getLearningJourney(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="About Dream Placers Academy"
        title="Who We Are"
        description="Dream Placers Academy is a leading IT training institute dedicated to empowering students with real-world technical skills, expert guidance, and career-focused learning to help them achieve successful placements and excel in the ever-evolving IT industry."
      >
        <Button href={whatsappEnquiryHref} size="lg">
          <MessageCircle className="h-4 w-4" aria-hidden />
          Talk to Us
        </Button>
      </PageHeader>

      <AboutIntro tone="light" />
      <Pillars pillars={pillars} />
      <LearningJourney steps={journey} />
      <WhyChooseUs features={features} />
      <CallToAction />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
            ]),
          ),
        }}
      />
    </>
  );
}
