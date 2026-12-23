import Image from "next/image";
import { notFound } from "next/navigation";
import {
  BadgeCheck,
  BriefcaseBusiness,
  Check,
  CircleDot,
  MessageCircle,
  Target,
} from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHeader } from "@/components/sections/PageHeader";
import { CourseGlanceCard } from "@/components/sections/CourseGlanceCard";
import { CourseTracks } from "@/components/sections/CourseTracks";
import { TechStack } from "@/components/sections/TechStack";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { CourseCard } from "@/components/cards/CourseCard";
import { CourseProjectCard } from "@/components/cards/CourseProjectCard";
import {
  breadcrumbJsonLd,
  courseJsonLd,
  createMetadata,
  toIsoDuration,
} from "@/lib/seo";
import { getCourseBySlug, getCourseSlugs, getRelatedCourses } from "@/lib/api";
import { courseIncludes } from "@/data/courses";
import { getCourseImage } from "@/lib/courseTheme";
import { courseWhatsappHref } from "@/lib/utils";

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
      description: "This course is no longer listed.",
      path: `/courses/${slug}`,
    });
  }

  return createMetadata({
    title: `${course.title} Course in Chennai`,
    description: `${course.title} course in Chennai, ${course.duration}. Learn ${course.technologies.slice(0, 3).join(", ")} through real projects, with placement support. Classroom or online.`,
    path: `/courses/${course.slug}`,
  });
}

export default async function CourseDetailPage({ params }: CoursePageProps) {
  const { slug } = await params;
  const [course, related] = await Promise.all([
    getCourseBySlug(slug),
    getRelatedCourses(slug),
  ]);

  if (!course) notFound();

  const countWords: Record<number, string> = { 1: "One", 2: "Two", 3: "Three", 4: "Four", 5: "Five" };
  const projectCountWord =
    countWords[course.projects.length] ?? String(course.projects.length);

  return (
    <>
      <PageHeader
        eyebrow={course.category}
        title={`${course.title} Course in Chennai`}
        highlight={course.title}
        description={course.tagline}
      >
        <div className="flex flex-col gap-8">
          <ul className="flex flex-wrap gap-2">
            {course.technologies.map((tech) => (
              <li key={tech}>
                <Badge tone="brand">{tech}</Badge>
              </li>
            ))}
          </ul>

          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {course.highlights.slice(0, 4).map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-mist"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-tick" aria-hidden />
                {highlight}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="#enquire" size="lg">
              Get the fee and batch dates
            </Button>
            <Button href={courseWhatsappHref(course.title)} variant="secondary" size="lg">
              <MessageCircle className="h-4 w-4" aria-hidden />
              WhatsApp us
            </Button>
          </div>
        </div>
      </PageHeader>

      {/* ---------- Overview + sticky facts rail ---------- */}
      <Section tone="muted">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.55fr_1fr] lg:items-start lg:gap-16">
            <div className="min-w-0">
              <Reveal>
                <div className="relative aspect-[16/9] overflow-hidden rounded-[1.75rem] border-2 border-gold-500/50 bg-panel shadow-[var(--shadow-lift)]">
                  <Image
                    src={getCourseImage(course.slug)}
                    alt={`${course.title} training at Dream Placers Academy`}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <h2 className="mt-12 font-display text-2xl font-extrabold text-fg md:text-3xl">
                  About this course
                </h2>
                <p className="mt-5 text-[0.975rem] leading-relaxed text-mist md:text-base">
                  {course.description}
                </p>
              </Reveal>

              <div className="mt-12 grid gap-6 sm:grid-cols-2">
                <Reveal delay={0.15}>
                  <div className="h-full rounded-3xl border border-line bg-card p-7 shadow-[var(--shadow-soft)]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-tint text-accent">
                      <Target className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-extrabold text-fg">
                      Who this course is for
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {course.whoIsThisFor.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-mist"
                        >
                          <CircleDot
                            className="mt-1 h-3.5 w-3.5 shrink-0 text-accent"
                            aria-hidden
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal delay={0.22}>
                  <div className="h-full rounded-3xl border border-line bg-card p-7 shadow-[var(--shadow-soft)]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-tint text-tick">
                      <BadgeCheck className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-extrabold text-fg">
                      What you need to start
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {course.prerequisites.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-mist"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-tick"
                            aria-hidden
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 border-t border-hair pt-4 text-xs leading-relaxed text-soft">
                      Not sure if you qualify? Talk to us — we would rather tell
                      you honestly than enrol you into the wrong course.
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>

            <CourseGlanceCard course={course} />
          </div>
        </Container>
      </Section>

      {/* ---------- Tools & Technologies ---------- */}
      <Section>
        <Container>
          <TechStack technologies={course.technologies} />
        </Container>
      </Section>

      {/* ---------- Tracks (when this course bundles specialisations) ---------- */}
      {course.tracks && course.tracks.length > 0 ? (
        <Section tone="muted">
          <Container>
            <CourseTracks tracks={course.tracks} />
          </Container>
        </Section>
      ) : null}

      {/* ---------- Curriculum ---------- */}
      <Section>
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Curriculum"
                title="What you will work through"
                description="Four modules, each ending in something you have built rather than a test you have passed."
              />
              <Reveal delay={0.15}>
                <div className="mt-10 rounded-3xl border border-line bg-card p-7">
                  <h3 className="font-display text-base font-extrabold text-fg">
                    Course highlights
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {course.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3 text-sm text-mist"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-tick"
                          aria-hidden
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <ol className="flex flex-col gap-5">
              {course.curriculum.map((module, index) => (
                <li key={module.title}>
                  <Reveal delay={Math.min(index * 0.08, 0.3)}>
                    <article className="rounded-3xl border border-line bg-card p-7 shadow-[var(--shadow-soft)] transition-shadow duration-500 hover:shadow-[var(--shadow-lift)] md:p-8">
                      <div className="flex items-baseline gap-4">
                        <span className="font-display text-sm font-extrabold text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-display text-xl font-extrabold text-fg">
                          {module.title}
                        </h3>
                      </div>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {module.topics.map((topic) => (
                          <li
                            key={topic}
                            className="rounded-full bg-card px-3 py-1.5 text-xs text-mist"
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

      {/* ---------- Projects ---------- */}
      <Section tone="muted">
        <Container>
          <SectionHeading
            eyebrow="Real-Time Projects"
            title="What you will build"
            description={`${projectCountWord} real-time, industry-style ${course.projects.length === 1 ? "project" : "projects"} you complete during the course, each reviewed by your trainer. These become the portfolio you walk an interviewer through.`}
          />

          <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {course.projects.map((project, index) => (
              <li key={project.title}>
                <CourseProjectCard project={project} index={index} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* ---------- Careers + outcomes ---------- */}
      <Section tone="dark">
        <div aria-hidden className="grid-lines absolute inset-0 opacity-25" />

        <Container className="relative">
          <SectionHeading
            eyebrow="After The Course"
            title="Where this course can take you"
            description="The roles this course prepares you to apply for, and the skills you should be able to demonstrate in an interview."
          />

          <Reveal delay={0.1}>
            <div className="mt-14 flex items-center gap-2.5 text-sm font-medium text-accent">
              <BriefcaseBusiness className="h-4 w-4" aria-hidden />
              Roles you can apply for
            </div>
            <ul className="mt-5 flex flex-wrap gap-3">
              {course.careerRoles.map((role) => (
                <li
                  key={role}
                  className="border border-line bg-card rounded-full px-5 py-2.5 text-sm font-medium text-fg"
                >
                  {role}
                </li>
              ))}
            </ul>
          </Reveal>

          <ul className="mt-14 grid gap-6 md:grid-cols-2">
            {course.outcomes.map((outcome, index) => (
              <li key={outcome}>
                <Reveal delay={index * 0.08}>
                  <div className="border border-line bg-card flex items-start gap-4 rounded-3xl p-6">
                    <Check
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                      aria-hidden
                    />
                    <span className="text-[0.95rem] leading-relaxed text-mist">
                      {outcome}
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={0.2}>
            <p className="mt-12 max-w-2xl text-sm leading-relaxed text-soft">
              We provide placement support — resume preparation, mock interviews
              and interview guidance — but hiring decisions belong to the
              employer. We will not promise you a job, and we would be cautious
              of any institute that does.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* ---------- What's included ---------- */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="What's Included"
            title="Everything that comes with your enrolment"
            description="The same support is included with every course at Dream Placers Academy — no add-ons, no hidden charges."
          />

          <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {courseIncludes.map((item, index) => (
              <li key={item}>
                <Reveal delay={Math.min(index * 0.05, 0.3)}>
                  <div className="flex h-full items-start gap-3 rounded-3xl border border-line bg-card p-6 shadow-[var(--shadow-soft)]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-tick"
                      aria-hidden
                    />
                    <span className="text-sm leading-relaxed text-mist">
                      {item}
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* ---------- Related courses ---------- */}
      {related.length > 0 ? (
        <Section tone="muted">
          <Container>
            <SectionHeading
              eyebrow="Other Courses"
              title="You may also be considering"
              description="Still deciding? These are the courses students most often compare this one against."
            />

            <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <li key={item.id}>
                  <CourseCard course={item} index={index} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <EnquirySection course={{ slug: course.slug, title: course.title }} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            courseJsonLd({
              name: course.title,
              description: course.description,
              path: `/courses/${course.slug}`,
              duration: toIsoDuration(course.duration),
              mode: course.mode,
            }),
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Courses", path: "/courses" },
              { name: course.title, path: `/courses/${course.slug}` },
            ]),
          ]),
        }}
      />
    </>
  );
}
