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
 * Scroll-linked step track. The connecting rule draws itself as you scroll and
 * each step fades in behind it. Scaled rather than resized, so the whole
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
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: element,
              start: "top 70%",
              end: "bottom 75%",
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
            scrollTrigger: { trigger: item, start: "top 85%", once: true },
          },
        );
      });
    },
    [steps.length],
  );

  return (
    <Section tone="dark" id="journey">
      <div aria-hidden className="grid-lines absolute inset-0 opacity-30" />
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-[130px]"
      />

      <Container className="relative">
        <SectionHeading
          tone="dark"
          align="center"
          eyebrow="How It Works"
          title="Your Path From Classroom to Career"
          className="mx-auto"
        />

        <div ref={scope} className="relative mt-20">
          {/* Connecting rule, desktop only — mirrors the old site's step track. */}
          <div
            aria-hidden
            className="absolute left-[16%] right-[16%] top-9 hidden h-px bg-white/10 lg:block"
          >
            <span
              data-line
              className="absolute inset-0 block origin-left bg-gradient-to-r from-cyan-accent to-brand-500"
            />
          </div>

          <ol className="relative grid gap-8 lg:grid-cols-3">
            {steps.map((step) => (
              <li
                key={step.id}
                data-step
                className="will-reveal flex flex-col items-center text-center"
              >
                <span className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border border-white/15 bg-navy text-lg font-bold tracking-[0.06em] text-cyan-accent">
                  {String(step.step).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-2xl font-bold tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-slate-400">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
