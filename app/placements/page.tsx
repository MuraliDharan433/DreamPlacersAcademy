import { Award, Building2, TrendingUp, Users } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/sections/PageHeader";
import { CallToAction } from "@/components/sections/CallToAction";
import { PlacementCard } from "@/components/cards/PlacementCard";
import { ReviewCard } from "@/components/cards/ReviewCard";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";
import { getPlacements, getReviews } from "@/lib/api";
import { mapsUrl } from "@/data/site";

export const metadata = createMetadata({
  title: "Student Placements & Reviews",
  description:
    "Companies our students have joined, the roles and packages they were placed at, and reviews from students at Dream Placers Academy in Chennai.",
  path: "/placements",
});

/** Parses "₹4.2 LPA" → 4.2. Returns null for anything that doesn't match. */
function parseLpa(value: string): number | null {
  const match = value.match(/([\d.]+)/);
  return match ? Number(match[1]) : null;
}

export default async function PlacementsPage() {
  const [placements, reviews] = await Promise.all([
    getPlacements(),
    getReviews(),
  ]);

  const packageValues = placements
    .map((placement) => parseLpa(placement.package))
    .filter((value): value is number => value !== null);

  const averagePackage =
    packageValues.length > 0
      ? packageValues.reduce((sum, value) => sum + value, 0) / packageValues.length
      : null;
  const highestPackage =
    packageValues.length > 0 ? Math.max(...packageValues) : null;
  const hiringPartners = new Set(placements.map((placement) => placement.company))
    .size;

  const stats = [
    { icon: Users, label: "Students Placed", value: String(placements.length) },
    { icon: Building2, label: "Hiring Partners", value: String(hiringPartners) },
    {
      icon: TrendingUp,
      label: "Average Package",
      value: averagePackage ? `₹${averagePackage.toFixed(1)} LPA` : "—",
    },
    {
      icon: Award,
      label: "Highest Package",
      value: highestPackage ? `₹${highestPackage.toFixed(1)} LPA` : "—",
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Placements"
        title="Where our students go after training"
        description="Real outcomes from real batches — the companies our students joined, the roles they were placed in, and what they say about training with us."
      />

      {/* ---------- Stats strip ---------- */}
      <Section size="compact" tone="muted">
        <Container>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <li key={stat.label}>
                <Reveal delay={index * 0.08}>
                  <div className="flex h-full flex-col items-start gap-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-[var(--shadow-soft)]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                      <stat.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <p className="font-display text-2xl font-semibold tracking-tight text-ink">
                      {stat.value}
                    </p>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* ---------- Placements grid ---------- */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Recent Placements"
            title="Students, roles and offers"
            description="A sample of students placed across our courses. Ask us for the full, current list for any specific course."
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

      {/* ---------- Reviews ---------- */}
      <Section tone="muted">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="What Students Say"
              title="Reviews from our students"
              description="Shared here as written, from students who trained with us."
            />
            <Reveal delay={0.15} className="shrink-0">
              <Button href={mapsUrl} variant="secondary" external>
                Read our Google reviews
              </Button>
            </Reveal>
          </div>

          <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {reviews.map((review, index) => (
              <li key={review.id}>
                <ReviewCard review={review} index={index} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CallToAction
        title="Want to be our next placement?"
        description="Message us on WhatsApp to talk through which course fits your background and the placement support that comes with it."
      />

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
