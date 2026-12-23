import { Building2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

interface HiringPartnersProps {
  companies: string[];
}

/**
 * Auto-scrolling strip of hiring-partner names. Renders the list twice back
 * to back so the CSS animation (translateX -50%) loops without a visible
 * seam; pauses on hover/focus so it stays readable and doesn't fight
 * keyboard navigation.
 */
export function HiringPartners({ companies }: HiringPartnersProps) {
  if (companies.length === 0) return null;

  const track = [...companies, ...companies];

  return (
    <section className="relative overflow-hidden border-y border-line py-12">
      <div aria-hidden className="grid-lines absolute inset-0 opacity-40" />

      <Container className="relative">
        <Reveal>
          <div className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:items-baseline sm:justify-between sm:text-left">
            <Eyebrow className="justify-center sm:justify-start">
              Where Our Students Get Hired
            </Eyebrow>
            <p className="text-sm text-soft">
              Companies that have hired our students
            </p>
          </div>
        </Reveal>
      </Container>

      <div
        className="group relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        role="list"
        aria-label="Hiring partner companies"
      >
        <div className="animate-marquee flex w-max items-center gap-4 group-hover:[animation-play-state:paused]">
          {track.map((company, index) => (
            <span
              key={`${company}-${index}`}
              role="listitem"
              className="flex shrink-0 items-center gap-2.5 rounded-full border border-line bg-card px-6 py-3 text-sm font-medium text-mist transition-colors duration-300 hover:border-gold-500/70 hover:bg-tint hover:text-accent"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-card text-accent shadow-[var(--shadow-soft)]">
                <Building2 className="h-3.5 w-3.5" aria-hidden />
              </span>
              {company}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
