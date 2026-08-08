import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

interface AboutIntroProps {
  tone?: "light" | "muted";
}

/** About copy carried over from the existing home page, word for word. */
export function AboutIntro({ tone = "muted" }: AboutIntroProps) {
  return (
    <Section tone={tone} id="about">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Who We Are" title="About Us" />

            <div className="mt-7 flex flex-col gap-5 text-[0.975rem] leading-relaxed text-slate-600">
              <Reveal>
                <p>
                  <b className="font-semibold text-brand-600">
                    Dream Placers Academy
                  </b>{" "}
                  is a leading IT training institute dedicated to helping
                  students build successful careers in the ever-growing tech
                  industry. We offer comprehensive, job-oriented training
                  programs designed to bridge the gap between academic knowledge
                  and industry expectations.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  At Dream Placers Academy, we believe in learning by doing.{" "}
                  <b className="font-semibold text-brand-600">
                    Our expert trainers bring real-world experience into the
                    classroom
                  </b>
                  , ensuring every student gains both theoretical understanding
                  and practical exposure — from web technologies to data
                  analytics and DevOps.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p>
                  What sets us apart is our commitment to{" "}
                  <b className="font-semibold text-brand-600">
                    every student&apos;s success
                  </b>{" "}
                  — personalized mentorship, mock interviews, resume support,
                  and placement guidance until careers are shaped and futures
                  begin.
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.15}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[var(--shadow-lift)]">
              <Image
                src="/assets/Images/illustrations/student-with-laptop.png"
                alt="Student learning IT skills with a laptop at Dream Placers Academy"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                loading="lazy"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.05]"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
