import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export interface LegalClause {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalContentProps {
  updated: string;
  clauses: LegalClause[];
}

/** Shared long-form layout for Privacy and Terms. */
export function LegalContent({ updated, clauses }: LegalContentProps) {
  return (
    <Section size="compact">
      <Container size="narrow">
        <p className="text-sm text-slate-500">Last updated {updated}</p>

        <div className="mt-12 flex flex-col gap-12">
          {clauses.map((clause, index) => (
            <Reveal key={clause.heading} delay={Math.min(index * 0.05, 0.25)}>
              <section>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                  {clause.heading}
                </h2>
                {clause.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="mt-4 text-[0.95rem] leading-relaxed text-slate-600"
                  >
                    {paragraph}
                  </p>
                ))}
                {clause.bullets ? (
                  <ul className="mt-5 flex flex-col gap-3">
                    {clause.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-3 text-[0.95rem] leading-relaxed text-slate-600"
                      >
                        <span
                          aria-hidden
                          className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-brand-600"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
