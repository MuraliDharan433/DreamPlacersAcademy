"use client";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { gsap, useGsapContext } from "@/hooks/useGsap";
import type { JourneyStep } from "@/types";

interface LearningJourneyProps {
  steps: JourneyStep[];
}

/**
 * Scroll-linked timeline: a vertical rule fills as you scroll and each step
 * fades in beside it. The rule is scaled rather than resized so the whole
 * animation stays on the compositor.
 */
export function LearningJourney({ steps }: LearningJourneyProps) {
  const scope = useGsapContext<HTMLDivElement>(
    (_ctx, element) => {
      const line = element.querySelector<HTMLElement>("[data-line]");
      const items = element.querySelectorAll<HTMLElement>("[data-step]");

      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: element,
              start: "top 65%",
              end: "bottom 80%",
              scrub: 0.5,
            },
          },
        );
      }

      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: item, start: "top 82%", once: true },
          },
        );
      });
    },
    [steps.length],
  );

  return (
    <Section tone="dark" id="journey" size="spacious">
      <div aria-hidden className="grid-lines absolute inset-0 opacity-30" />

      <Container className="relative">
        <SectionHeading
          tone="dark"
          eyebrow="How It Works"
          title="From Learner to IT Professional"
          description="Three stages, each with an outcome you can point at before the next one begins — the same path every one of our placed students has walked."
        />

        <div ref={scope} className="relative mt-20 pl-10 md:pl-0">
          <div
            aria-hidden
            className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-white/12 md:left-1/2 md:-translate-x-1/2"
          >
            <span
              data-line
              className="absolute inset-0 block w-px origin-top bg-gradient-to-b from-cyan-accent to-brand-600"
            />
          </div>

          <ol>
            {steps.map((step, index) => (
              <li
                key={step.id}
                data-step
                className="will-reveal relative pb-14 last:pb-0 md:grid md:grid-cols-2 md:gap-16"
              >
                <span
                  aria-hidden
                  className="absolute -left-10 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-white/20 bg-navy md:left-1/2 md:-translate-x-1/2"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-accent" />
                </span>

                <div
                  className={
                    index % 2 === 0
                      ? "md:col-start-1 md:pr-4 md:text-right"
                      : "md:col-start-2 md:pl-4"
                  }
                >
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-300">
                    {step.duration}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-slate-400 md:inline-block">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
