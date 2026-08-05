import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHeader } from "@/components/sections/PageHeader";
import { Trainers } from "@/components/sections/Trainers";
import { PlacementStats } from "@/components/sections/PlacementStats";
import { CallToAction } from "@/components/sections/CallToAction";
import { Reveal } from "@/components/ui/Reveal";
import { createMetadata } from "@/lib/seo";
import { getPlacementStats, getTrainers } from "@/lib/api";

export const metadata = createMetadata({
  title: "About",
  description:
    "Why we started a training institute that runs like an engineering team, and how we hold ourselves accountable to the outcomes we promise.",
  path: "/about",
});

const principles = [
  {
    title: "Teach only what is used",
    body: "Every topic in a syllabus has to justify itself against a job description. If nothing in the market asks for it, it comes out — which is why the curriculum is revised each quarter rather than each decade.",
  },
  {
    title: "Small batches, or none",
    body: "Eighteen learners is the point at which a trainer can still read everyone's code each week. We have turned away enrolments rather than push a batch to twenty-five.",
  },
  {
    title: "Honest numbers",
    body: "We publish placement figures drawn from offer letters, including the ones that took nine months. An institute that only reports its best batch is telling you very little.",
  },
  {
    title: "Support that does not expire",
    body: "Placement help continues until you are hired, and mock interview slots stay open to alumni years later when they are switching jobs.",
  },
];

const timeline = [
  { year: "2016", event: "Started with a single Java batch of nine students in a rented room in T. Nagar." },
  { year: "2018", event: "Added full stack and testing tracks; first cohort of hiring partners signed on." },
  { year: "2020", event: "Moved the entire institute online in eleven days without cancelling a batch." },
  { year: "2022", event: "Opened the Guindy campus, with lab infrastructure built for hybrid delivery." },
  { year: "2024", event: "Launched the Data Science & AI programme, including an applied LLM track." },
  { year: "2026", event: "4,200 engineers trained across 68 batches, and 210 companies hiring from us." },
];

export default async function AboutPage() {
  const [trainers, stats] = await Promise.all([
    getTrainers(),
    getPlacementStats(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="An institute built by engineers who were tired of bad training"
        description="We spent our careers interviewing candidates who had certificates but had never shipped anything. Nexora exists to close that gap — deliberately, and at a scale small enough to stay honest."
      />

      <Section size="compact">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <SectionHeading
              eyebrow="Our Story"
              title="Started in 2016, still capped at 18 per batch"
            />
            <div className="flex flex-col gap-5 text-base leading-relaxed text-slate-600">
              <Reveal>
                <p>
                  Our founders were engineering managers who kept seeing the
                  same interview: a candidate with six certifications who could
                  not explain a single decision in their own code. The training
                  they had paid for was a syllabus read aloud.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  So the first batch was run the way a team onboards a new
                  engineer. Pick up a ticket, write the code, defend it in
                  review, ship it. Nine students, one trainer, no slides for the
                  first three weeks. Seven of the nine were placed within four
                  months.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p>
                  Ten years on the format has not fundamentally changed. The
                  stack is different, the campus is larger, and the placement
                  network is real — but a batch is still small enough that
                  nobody gets through it without writing code that someone
                  senior has read line by line.
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="muted">
        <Container>
          <SectionHeading
            eyebrow="How We Operate"
            title="Four principles we have not traded away"
            description="Each of these has cost us revenue at some point. They are still the reason our placement numbers hold up."
          />

          <ul className="mt-16 grid gap-6 md:grid-cols-2">
            {principles.map((principle, index) => (
              <li key={principle.title}>
                <Reveal delay={index * 0.08}>
                  <article className="h-full rounded-3xl border border-slate-200 bg-white p-8 shadow-[var(--shadow-soft)]">
                    <span className="font-display text-sm font-semibold text-brand-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink">
                      {principle.title}
                    </h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-slate-600">
                      {principle.body}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading eyebrow="Milestones" title="Ten years, one batch at a time" />

          <ol className="mt-16 divide-y divide-slate-200 border-y border-slate-200">
            {timeline.map((item, index) => (
              <li key={item.year}>
                <Reveal delay={Math.min(index * 0.06, 0.3)}>
                  <div className="grid gap-3 py-7 md:grid-cols-[8rem_1fr] md:gap-10">
                    <span className="font-display text-2xl font-semibold tracking-tight text-brand-600">
                      {item.year}
                    </span>
                    <p className="max-w-2xl text-base leading-relaxed text-slate-600">
                      {item.event}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <PlacementStats stats={stats} />
      <Trainers trainers={trainers} tone="light" />
      <CallToAction />
    </>
  );
}
