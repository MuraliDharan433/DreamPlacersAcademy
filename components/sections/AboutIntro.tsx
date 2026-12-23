import { BookOpen, CalendarDays, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { mapsUrl, siteConfig } from "@/data/site";
import { stats } from "@/data/stats";
import { formatAddress } from "@/lib/utils";

interface AboutIntroProps {
  tone?: "light" | "muted";
}

/** Who we are, beside the plain facts a visitor can check for themselves. */
export function AboutIntro({ tone = "muted" }: AboutIntroProps) {
  const facts = [
    { icon: MapPin, label: "Campus", value: formatAddress() },
    { icon: Clock, label: "Open", value: siteConfig.hours },
    { icon: Phone, label: "Phone", value: siteConfig.phoneDisplay },
    { icon: BookOpen, label: "Courses", value: `${stats.coursesOffered}, from 2 to 6 months` },
    { icon: CalendarDays, label: "Batches", value: "Weekday, weekend and live online" },
  ];

  return (
    <Section tone={tone} id="about">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Who We Are" title="We teach the job, not only the subject" highlight="the job" />

            <div className="mt-7 flex flex-col gap-5 text-[0.975rem] leading-relaxed text-mist md:text-base">
              <Reveal>
                <p>
                  A degree tells an employer what you studied. An interview asks
                  what you can do. Dream Placers Academy exists to close that
                  gap for students in Chennai and across Tamil Nadu.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  You learn by building. Our trainers have worked in the
                  industry, and they teach web development, testing, data, cloud
                  and design through projects you can open and explain in an
                  interview.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p>
                  Then we help you get in front of employers, with mentoring,
                  resume support and mock interviews that carry on after the
                  classes finish.
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.15}>
            <div className="on-dark rounded-[1.75rem] border-2 border-gold-500/50 bg-panel p-7 text-fg shadow-[var(--shadow-lift)] md:p-9">
              <h3 className="font-display text-xl font-extrabold">
                {siteConfig.name}, the facts
              </h3>
              <dl className="mt-5 divide-y divide-hair">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex items-start gap-4 py-4">
                    <fact.icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                    <div>
                      <dt className="text-sm text-soft">{fact.label}</dt>
                      <dd className="mt-0.5 text-[0.95rem] leading-relaxed">{fact.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <Button href={mapsUrl} variant="secondary" className="mt-4 w-full">
                <Navigation className="h-4 w-4" aria-hidden />
                See us on Google Maps
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
