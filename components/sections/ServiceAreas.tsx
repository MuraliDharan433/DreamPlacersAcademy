import { MapPin, Navigation } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { mapsUrl, serviceAreas, siteConfig } from "@/data/site";

/**
 * Local-relevance section. It exists for students first — telling them where we
 * are and whether they can realistically attend — and that same specificity is
 * what search engines read for "IT training institute near <place>" queries.
 */
export function ServiceAreas() {
  const { address } = siteConfig;

  return (
    <Section tone="muted" id="locations">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Where We Are"
              title="An IT training institute near Velachery and Tambaram"
              description="Our campus is on Velachery Tambaram Main Road at Santhospuram, within easy reach of the southern suburbs. Students across Tamil Nadu join the same live sessions online."
            />

            <Reveal delay={0.15} className="mt-9">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-[var(--shadow-soft)]">
                <p className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-slate-600">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-brand-600"
                    aria-hidden
                  />
                  <span>
                    {address.line1}, {address.line2}
                    <br />
                    {address.city}, {address.state}
                  </span>
                </p>
                <Button
                  href={mapsUrl}
                  variant="secondary"
                  size="sm"
                  className="mt-6"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden />
                  Get directions
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col gap-10">
            <Reveal delay={0.1}>
              <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                Easy to reach from
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {serviceAreas.neighbourhoods.map((area) => (
                  <li
                    key={area}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                Learning online from across Tamil Nadu
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-slate-600">
                Every classroom session is also delivered live online, so you can
                train with us without relocating.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {serviceAreas.cities.map((city) => (
                  <li
                    key={city}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600"
                  >
                    {city}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
