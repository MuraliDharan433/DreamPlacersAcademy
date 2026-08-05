import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { iconMap } from "@/lib/icons";
import type { Pillar } from "@/types";

interface PillarsProps {
  pillars: Pillar[];
}

/** Vision / Mission / Goals, carried over from the old About page. */
export function Pillars({ pillars }: PillarsProps) {
  return (
    <Section tone="muted" id="mission">
      <Container>
        <SectionHeading
          eyebrow="What Drives Us"
          title="Our Mission"
          description="Why the academy exists, what we do about it, and what we hold ourselves to."
        />

        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, index) => {
            const Icon = iconMap[pillar.icon];

            return (
              <li key={pillar.id} className="h-full">
                <Reveal delay={index * 0.08} className="h-full">
                  <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-[var(--shadow-soft)] transition-shadow duration-500 hover:shadow-[var(--shadow-lift)]">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div className="mt-6">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
