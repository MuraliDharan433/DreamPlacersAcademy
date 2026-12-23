import Link from "next/link";
import { notFound } from "next/navigation";

import { CourseCard } from "@/components/cards/CourseCard";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getCourses, getGuideBySlug, getGuides } from "@/lib/api";
import { articleJsonLd, breadcrumbJsonLd, createMetadata } from "@/lib/seo";

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const guides = await getGuides();
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = await getGuideBySlug(slug);
  if (!guide) return {};

  return createMetadata({
    title: guide.title,
    description: guide.description,
    path: `/guides/${guide.slug}`,
  });
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const [guide, courses, guides] = await Promise.all([
    getGuideBySlug(slug),
    getCourses(),
    getGuides(),
  ]);

  if (!guide) notFound();

  const related = courses.filter((course) =>
    guide.courseSlugs.includes(course.slug),
  );
  const others = guides.filter((item) => item.slug !== guide.slug);

  return (
    <>
      <PageHeader eyebrow="Guide" title={guide.title} description={guide.intro} />

      <Section size="compact" className="pt-0 md:pt-0">
        <Container>
          <article className="max-w-[42rem]">
            {guide.sections.map((section) => (
              <section key={section.heading} className="mt-12 first:mt-0">
                <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-4 text-base leading-[1.75] text-slate-600 md:text-lg md:leading-[1.75]"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.list ? (
                  <ul className="mt-5 list-disc space-y-2.5 pl-6 text-base leading-relaxed text-slate-600 marker:text-brand-600 md:text-lg">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </article>

          <nav aria-label="More guides" className="mt-16 max-w-[42rem] border-t border-slate-200 pt-8">
            <h2 className="font-display text-lg font-semibold text-ink">Read next</h2>
            <ul className="mt-3">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/guides/${item.slug}`}
                    className="inline-flex min-h-11 items-center font-semibold text-brand-600 underline-offset-4 hover:underline"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </Section>

      <Section tone="muted" size="compact">
        <Container>
          <h2 className="font-display text-3xl font-semibold text-ink">
            Courses mentioned in this guide
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((course, index) => (
              <li key={course.id}>
                <CourseCard course={course} index={index} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <EnquirySection />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            articleJsonLd(guide),
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Guides", path: "/guides" },
              { name: guide.title, path: `/guides/${guide.slug}` },
            ]),
          ]),
        }}
      />
    </>
  );
}
