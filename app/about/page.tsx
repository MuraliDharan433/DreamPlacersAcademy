import { PageHeader } from "@/components/sections/PageHeader";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { Pillars } from "@/components/sections/Pillars";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { LearningJourney } from "@/components/sections/LearningJourney";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { EnrolmentChecks } from "@/components/sections/EnrolmentChecks";
import { Button } from "@/components/ui/Button";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";
import {
  getEnrolmentChecks,
  getLearningJourney,
  getPillars,
  getWhyChooseUs,
} from "@/lib/api";
import { whatsappEnquiryHref } from "@/lib/utils";
import { MessageCircle } from "lucide-react";

export const metadata = createMetadata({
  title: "About Our IT Institute in Chennai",
  description:
    "Who we are, how we teach and how to check us before you enrol. Dream Placers Academy, an IT training institute at Santhospuram, Chennai.",
  path: "/about",
});

export default async function AboutPage() {
  const [pillars, features, journey, checks] = await Promise.all([
    getPillars(),
    getWhyChooseUs(),
    getLearningJourney(),
    getEnrolmentChecks(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="About Dream Placers Academy"
        title="An IT institute that shows its working" highlight="shows its working"
        description="We train students, graduates and career changers in Chennai for their first job in IT. You can read every syllabus, visit the campus and hear the full fee before you decide."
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
      <EnrolmentChecks checks={checks} />
      <EnquirySection />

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
