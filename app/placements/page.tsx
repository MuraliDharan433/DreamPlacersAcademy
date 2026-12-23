import { ExternalLink } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/sections/PageHeader";
import { PlacementSupport } from "@/components/sections/PlacementSupport";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { PlacementCard } from "@/components/cards/PlacementCard";
import { ReviewCard } from "@/components/cards/ReviewCard";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";
import {
  getFaqs,
  getPlacementSteps,
  getPlacements,
  getReviews,
} from "@/lib/api";
import { mapsUrl } from "@/data/site";
import { stats } from "@/data/stats";

export const metadata = createMetadata({
  title: "Placement Support",
  description:
    "How Dream Placers Academy in Chennai prepares students for IT jobs: reviewed projects, resume help, mock interviews and interview guidance with every course.",
  path: "/placements",
});

export default async function PlacementsPage() {
  const [steps, placements, reviews, faqs] = await Promise.all([
    getPlacementSteps(),
    getPlacements(),
    getReviews(),
    getFaqs(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Placements"
        title="We prepare you. You earn the job." highlight="You earn the job."
        description={`${stats.studentsPlaced} of our students have been placed so far. We cannot promise you will be next, because employers decide that. Here is exactly what we do to help.`}
      >
        <Button href="#enquire" size="lg">
          Ask about placements
        </Button>
      </PageHeader>

      <PlacementSupport steps={steps} />

      {/* ---------- Placements grid (hidden until real records exist) ---------- */}
      {placements.length > 0 ? (
        <Section>
          <Container>
            <SectionHeading
              eyebrow="Recent Placements"
              title="Students, roles and offers"
              description="Shared with each student's permission. Ask us for more from the course you are interested in."
            />

            <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {placements.map((placement, index) => (
                <li key={placement.id}>
                  <PlacementCard placement={placement} index={index} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {/* ---------- Reviews ---------- */}
      <Section size="compact">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Student Reviews"
              title="Read what students wrote on Google" highlight="on Google"
              description="Students post these reviews themselves and we cannot edit them, so they are the best place to check us."
            />
            <Reveal delay={0.15} className="shrink-0">
              <Button href={mapsUrl} size="lg">
                Open our Google listing
                <ExternalLink className="h-4 w-4" aria-hidden />
              </Button>
            </Reveal>
          </div>

          {reviews.length > 0 ? (
            <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {reviews.map((review, index) => (
                <li key={review.id}>
                  <ReviewCard review={review} index={index} />
                </li>
              ))}
            </ul>
          ) : null}
        </Container>
      </Section>

      <FaqSection faqs={faqs.filter((faq) => faq.category === "Placements")} />
      <EnquirySection />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Placements", path: "/placements" },
            ]),
          ),
        }}
      />
    </>
  );
}
