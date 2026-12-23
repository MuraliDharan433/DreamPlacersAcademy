import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import { iconMap } from "@/lib/icons";
import type { TrustStat } from "@/data/stats";

interface TrustStatsProps {
  stats: TrustStat[];
}

/**
 * Attaches to the bottom of the hero as one wide card, so it reads as part
 * of the hero rather than a separate section — matches the reference design.
 */
export function TrustStats({ stats }: TrustStatsProps) {
  return (
    <div className="relative z-20 -mt-10 mb-16 sm:-mt-14 md:-mt-16 md:mb-24">
      <Container>
        <Reveal>
          <div className="grid grid-cols-2 divide-y divide-hair rounded-3xl border border-hair bg-surface shadow-[var(--shadow-lift)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {stats.map((stat) => {
              const Icon = iconMap[stat.icon];

              return (
                <div
                  key={stat.id}
                  className="flex items-center gap-3 p-5 sm:flex-col sm:items-start sm:gap-3 sm:p-7"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-tint text-accent">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="whitespace-nowrap font-display text-2xl font-black text-accent sm:text-4xl">
                      <CountUpNumber value={stat.value} />
                    </p>
                    <p className="mt-1 text-xs text-soft sm:text-sm">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </div>
  );
}
