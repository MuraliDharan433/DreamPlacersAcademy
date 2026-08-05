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
          align="center"
          eyebrow="What Drives Us"
          title="Our Mission"
          className="mx-auto"
        />

        <ul className="mx-auto mt-16 flex max-w-4xl flex-col gap-6">
          {pillars.map((pillar, index) => {
            const Icon = iconMap[pillar.icon];

            return (
              <li key={pillar.id}>
                <Reveal delay={index * 0.08}>
                  <article className="flex flex-col items-center gap-6 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-[var(--shadow-soft)] transition-shadow duration-500 hover:shadow-[var(--shadow-lift)] sm:flex-row sm:text-left md:px-10">
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                      <Icon className="h-7 w-7" aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-ink">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-body">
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
