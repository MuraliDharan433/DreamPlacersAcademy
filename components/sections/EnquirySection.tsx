import { Suspense } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";
import { enquirySteps } from "@/data/trust";
import { getCourses } from "@/lib/api";
import { courseWhatsappHref, telHref, whatsappEnquiryHref } from "@/lib/utils";
import type { Course } from "@/types";

interface EnquirySectionProps {
  /** Preselects the course and names it in the copy. */
  course?: Pick<Course, "slug" | "title">;
}

/** Closing section with a short callback form, so nobody has to leave the page to enquire. */
export async function EnquirySection({ course }: EnquirySectionProps) {
  const courses = await getCourses();

  return (
    <Section tone="dark" id="enquire" className="scroll-mt-[var(--nav-height)]">
      <div aria-hidden className="grid-lines absolute inset-0 opacity-30" />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Talk To Us"
              title={course ? `Ask us about ${course.title}` : "Get a call back from us"}
              highlight={course ? course.title : "call back"}
              description="Leave your number and we will ring you. Asking costs nothing and does not commit you to anything."
            />

            <ol className="mt-10 flex flex-col gap-5">
              {enquirySteps.map((step, index) => (
                <li key={step}>
                  <Reveal delay={index * 0.1} className="flex items-start gap-4">
                    <span
                      aria-hidden
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hair font-display text-sm font-extrabold text-accent"
                    >
                      {index + 1}
                    </span>
                    <span className="pt-1 text-[0.975rem] leading-relaxed text-mist">
                      {step}
                    </span>
                  </Reveal>
                </li>
              ))}
            </ol>

            <Reveal delay={0.2} className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button
                href={course ? courseWhatsappHref(course.title) : whatsappEnquiryHref}
                variant="secondary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                WhatsApp us
              </Button>
              <Button href={telHref(siteConfig.phone)} variant="secondary">
                <Phone className="h-4 w-4" aria-hidden />
                {siteConfig.phoneDisplay}
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="min-w-0 text-fg">
            <Suspense
              fallback={<div aria-hidden className="h-[30rem] rounded-3xl bg-white/5" />}
            >
              <ContactForm
                compact
                defaultCourse={course?.slug}
                courses={courses.map(({ slug, title }) => ({ slug, title }))}
              />
            </Suspense>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
