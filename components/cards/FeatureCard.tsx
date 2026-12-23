import { MotionCard } from "@/components/ui/MotionCard";
import { iconMap } from "@/lib/icons";
import type { Feature } from "@/types";

interface FeatureCardProps {
  feature: Feature;
  index?: number;
}

export function FeatureCard({ feature, index = 0 }: FeatureCardProps) {
  const Icon = iconMap[feature.icon];

  return (
    <MotionCard index={index}>
      <article className="flex h-full flex-col rounded-3xl border border-line bg-card p-8 shadow-[var(--shadow-soft)] transition-colors duration-500 group-hover:border-gold-500/70">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-tint text-accent transition-colors duration-500 group-hover:bg-gold-500 group-hover:text-midnight">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <h3 className="mt-6 font-display text-xl font-extrabold text-fg">
          {feature.title}
        </h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-mist">
          {feature.description}
        </p>
      </article>
    </MotionCard>
  );
}
