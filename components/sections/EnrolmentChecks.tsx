import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { EnrolmentCheck } from "@/types";

interface EnrolmentChecksProps {
  checks: EnrolmentCheck[];
}

/**
 * Trust section written from the student's side: the questions to put to any
 * institute, with our answers and somewhere to verify each one.
 */
export function EnrolmentChecks({ checks }: EnrolmentChecksProps) {
  return (
    <Section id="check-us" className="scroll-mt-[var(--nav-height)]">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-[calc(var(--nav-height)+3rem)] lg:self-start">
            <SectionHeading
              eyebrow="Before You Pay Anyone"
              title="Five questions to ask any institute" highlight="Five questions"
              description="Choosing the wrong institute costs you money and months. Put these to every place you visit, including us. Here are our answers."
            />
          </div>

          <ul className="border-t border-line">
            {checks.map((check) => {
              const external = check.link.href.startsWith("http");

              return (
                <li key={check.id} className="border-b border-line py-8">
                  <Reveal>
                    <h3 className="font-display text-xl font-extrabold text-fg md:text-2xl">
                      {check.question}
                    </h3>
                    <p className="mt-3 max-w-xl text-[0.975rem] leading-relaxed text-mist">
                      {check.answer}
                    </p>
                    <Link
                      href={check.link.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="group mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent underline-offset-4 hover:underline"
                    >
                      {check.link.label}
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </Link>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
