"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock, MessageCircle, RotateCcw, Signal } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  recommendCourse,
  type Experience,
  type FinderAnswers,
  type Interest,
  type Pace,
} from "@/lib/courseFinder";
import { premiumEase } from "@/lib/motion";
import { courseWhatsappHref } from "@/lib/utils";
import type { Course } from "@/types";

type FinderCourse = Pick<
  Course,
  "slug" | "title" | "duration" | "level" | "careerRoles"
>;

interface CourseFinderProps {
  courses: FinderCourse[];
}

const interests: { value: Interest; label: string }[] = [
  { value: "build", label: "Building websites and apps people use" },
  { value: "logic", label: "Working out how systems run behind the screen" },
  { value: "test", label: "Spotting mistakes other people miss" },
  { value: "data", label: "Numbers, charts and finding patterns" },
  { value: "cloud", label: "Servers, cloud and automation" },
  { value: "design", label: "Design, colour and how things look" },
];

const experiences: { value: Experience; label: string }[] = [
  { value: "none", label: "I have never written code" },
  { value: "some", label: "I know a little from college or YouTube" },
  { value: "working", label: "I already work in IT" },
];

const paces: { value: Pace; label: string }[] = [
  { value: "short", label: "About 2 to 3 months" },
  { value: "long", label: "4 to 6 months, if it opens more roles" },
];

const steps = [
  { key: "interest", question: "Which of these sounds most like you?", options: interests },
  { key: "experience", question: "How much coding have you done?", options: experiences },
  { key: "pace", question: "How long can you give to a course?", options: paces },
] as const;

/** Three questions to one suggested course, for visitors who do not know where to start. */
export function CourseFinder({ courses }: CourseFinderProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<FinderAnswers>>({});
  const panelRef = useRef<HTMLHeadingElement>(null);
  const interacted = useRef(false);

  // Move focus with the question so keyboard and screen-reader users follow along.
  useEffect(() => {
    if (interacted.current) panelRef.current?.focus({ preventScroll: true });
  }, [step]);

  const goTo = (next: number) => {
    interacted.current = true;
    setStep(next);
  };

  const choose = (key: keyof FinderAnswers, value: string) => {
    setAnswers((current) => ({ ...current, [key]: value }));
    goTo(step + 1);
  };

  const restart = () => {
    setAnswers({});
    goTo(0);
  };

  const done = step >= steps.length;
  const result = done ? recommendCourse(answers as FinderAnswers) : null;
  const course = courses.find((item) => item.slug === result?.slug);
  const alternate = courses.find((item) => item.slug === result?.alternateSlug);
  const current = steps[step];

  return (
    <Section tone="dark" id="course-finder" className="scroll-mt-[var(--nav-height)]">
      <div aria-hidden className="grid-lines absolute inset-0 opacity-30" />

      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <SectionHeading
            tone="dark"
            eyebrow="Course Finder"
            title="Not sure what to study?"
            description="Answer three quick questions and we will suggest where to start. No phone number needed."
          />

          <div className="flex min-h-[31rem] flex-col rounded-3xl bg-white p-6 text-ink shadow-[var(--shadow-lift)] sm:p-9">
            <div
              className="flex gap-2"
              role="progressbar"
              aria-label="Course finder progress"
              aria-valuemin={0}
              aria-valuemax={steps.length}
              aria-valuenow={Math.min(step, steps.length)}
            >
              {steps.map((item, index) => (
                <span
                  key={item.key}
                  className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100"
                >
                  <motion.span
                    className="block h-full origin-left rounded-full bg-brand-600"
                    initial={false}
                    animate={{ scaleX: index < step ? 1 : 0 }}
                    transition={{ duration: 0.5, ease: premiumEase }}
                  />
                </span>
              ))}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -28 }}
                transition={{ duration: 0.28, ease: premiumEase }}
                className="flex flex-1 flex-col pt-7"
              >
                {current ? (
                  <>
                    <h3
                      ref={panelRef}
                      tabIndex={-1}
                      className="font-display text-xl font-semibold text-ink outline-none sm:text-2xl"
                    >
                      {current.question}
                    </h3>
                    <ul className="mt-6 flex flex-col gap-2.5">
                      {current.options.map((option) => (
                        <li key={option.value}>
                          <button
                            type="button"
                            onClick={() => choose(current.key, option.value)}
                            className="group flex min-h-12 w-full items-center justify-between gap-4 rounded-2xl border border-slate-200 px-5 py-3 text-left text-[0.95rem] text-slate-700 transition-colors duration-300 hover:border-brand-600 hover:bg-brand-50 hover:text-brand-700"
                          >
                            {option.label}
                            <ArrowRight
                              className="h-4 w-4 shrink-0 text-slate-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand-600"
                              aria-hidden
                            />
                          </button>
                        </li>
                      ))}
                    </ul>
                    {step > 0 ? (
                      <button
                        type="button"
                        onClick={() => goTo(step - 1)}
                        className="mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-4 text-sm font-medium text-slate-500 hover:text-ink"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden />
                        Back
                      </button>
                    ) : null}
                  </>
                ) : course && result ? (
                  <>
                    <p className="text-sm font-medium text-slate-500">
                      We suggest starting with
                    </p>
                    <h3
                      ref={panelRef}
                      tabIndex={-1}
                      className="mt-2 font-display text-3xl font-semibold text-brand-600 outline-none sm:text-4xl"
                    >
                      {course.title}
                    </h3>
                    <p className="mt-4 text-[0.95rem] leading-relaxed text-slate-600">
                      {result.reason}
                    </p>

                    <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-y border-slate-100 py-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-brand-600" aria-hidden />
                        <dt className="sr-only">Duration</dt>
                        <dd className="font-semibold">{course.duration}</dd>
                      </div>
                      <div className="flex items-center gap-2">
                        <Signal className="h-4 w-4 text-brand-600" aria-hidden />
                        <dt className="sr-only">Level</dt>
                        <dd className="font-semibold">{course.level}</dd>
                      </div>
                      <div className="w-full">
                        <dt className="text-slate-500">Jobs it prepares you to apply for</dt>
                        <dd className="mt-1 font-medium">
                          {course.careerRoles.slice(0, 3).join(", ")}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <Button href={courseWhatsappHref(course.title)}>
                        <MessageCircle className="h-4 w-4" aria-hidden />
                        Ask about this course
                      </Button>
                      <Button href={`/courses/${course.slug}`} variant="secondary">
                        See the syllabus
                      </Button>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-1 pt-6 text-sm text-slate-500">
                      {alternate ? (
                        <p>
                          Also worth a look:{" "}
                          <Link
                            href={`/courses/${alternate.slug}`}
                            className="font-semibold text-brand-600 underline-offset-4 hover:underline"
                          >
                            {alternate.title}
                          </Link>
                        </p>
                      ) : null}
                      <button
                        type="button"
                        onClick={restart}
                        className="inline-flex min-h-11 items-center gap-2 font-medium hover:text-ink"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                        Start again
                      </button>
                    </div>
                  </>
                ) : null}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </Section>
  );
}
