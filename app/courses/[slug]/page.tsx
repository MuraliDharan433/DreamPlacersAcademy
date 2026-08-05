import { notFound } from "next/navigation";
import { ArrowRight, Check, Clock, Layers, Signal } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHeader } from "@/components/sections/PageHeader";
import { CallToAction } from "@/components/sections/CallToAction";
import { courseJsonLd, createMetadata } from "@/lib/seo";
import { getCourseBySlug, getCourseSlugs } from "@/lib/api";

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

/** Pre-renders every course at build time. */
export async function generateStaticParams() {
  const slugs = await getCourseSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) {
    return createMetadata({
      title: "Course not found",
      description: "This programme is no longer listed.",
      path: `/courses/${slug}`,
    });
  }

  return createMetadata({
    title: course.title,
    description: course.tagline,
    path: `/courses/${course.slug}`,
  });
}

export default async function CourseDetailPage({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) notFound();

  const facts = [
    { icon: Clock, label: "Duration", value: course.duration },
    { icon: Signal, label: "Level", value: course.level },
    { icon: Layers, label: "Mode", value: course.mode },
  ];

  return (
    <>
      <PageHeader
        eyebrow={course.category}
        title={course.title}
        description={course.description}
      >
        <div className="flex flex-col gap-8">
          <ul className="flex flex-wrap gap-2">
            {course.technologies.map((tech) => (
              <li key={tech}>
                <Badge tone="brand">{tech}</Badge>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={`/contact?course=${course.slug}`} size="lg">
              Enquire about this course
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <Button href="/contact?intent=demo" variant="secondary" size="lg">
              Book a free demo
            </Button>
          </div>
        </div>
      </PageHeader>

      <Section size="compact" tone="muted">
        <Container>
          <dl className="grid gap-6 sm:grid-cols-3">
            {facts.map((fact, index) => (
              <Reveal key={fact.label} delay={index * 0.08}>
                <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-[var(--shadow-soft)]">
                  <dt className="flex items-center gap-2 text-sm text-slate-500">
                    <fact.icon className="h-4 w-4 text-brand-600" aria-hidden />
                    {fact.label}
                  </dt>
                  <dd className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink">
                    {fact.value}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Curriculum"
                title="What you will actually work through"
                description="Four modules, each ending in something you have built rather than a test you have passed."
              />
              <div className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-7">
                <h3 className="font-display text-base font-semibold text-ink">
                  Programme highlights
                </h3>
                <ul className="mt-4 space-y-3">
                  {course.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm text-slate-600"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                        aria-hidden
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <ol className="flex flex-col gap-5">
              {course.curriculum.map((module, index) => (
                <li key={module.title}>
                  <Reveal delay={Math.min(index * 0.08, 0.3)}>
                    <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-[var(--shadow-soft)] md:p-8">
                      <div className="flex items-baseline gap-4">
                        <span className="font-display text-sm font-semibold text-brand-600">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                          {module.title}
                        </h3>
                      </div>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {module.topics.map((topic) => (
                          <li
                            key={topic}
                            className="rounded-full bg-slate-50 px-3 py-1.5 text-xs text-slate-600"
                          >
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section tone="dark">
        <div aria-hidden className="grid-lines absolute inset-0 opacity-25" />
        <Container className="relative">
          <SectionHeading
            tone="dark"
            eyebrow="Outcomes"
            title="What you can do by the end"
            description="These are the claims we are willing to have tested in an interview room."
          />

          <ul className="mt-14 grid gap-6 md:grid-cols-2">
            {course.outcomes.map((outcome, index) => (
              <li key={outcome}>
                <Reveal delay={index * 0.08}>
                  <div className="glass-dark flex items-start gap-4 rounded-2xl p-6">
                    <Check
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                      aria-hidden
                    />
                    <span className="text-[0.95rem] leading-relaxed text-slate-200">
                      {outcome}
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CallToAction
        title={`Sit in on a ${course.title} session`}
        description="Attend one live class with the current batch before you decide. No payment, no commitment."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            courseJsonLd({
              name: course.title,
              description: course.description,
              path: `/courses/${course.slug}`,
            }),
          ),
        }}
      />
    </>
  );
}
