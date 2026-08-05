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
      <article className="flex h-full flex-col items-center rounded-2xl border border-slate-200 bg-white p-9 text-center shadow-[var(--shadow-soft)] transition-colors duration-500 group-hover:border-brand-200">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-brand-600 transition-colors duration-500 group-hover:bg-brand-600 group-hover:text-white">
          <Icon className="h-7 w-7" aria-hidden />
        </span>
        <h3 className="mt-6 text-lg font-bold tracking-tight text-ink">
          {feature.title}
        </h3>
        <p className="mt-3 text-[0.925rem] leading-relaxed text-body">
          {feature.description}
        </p>
      </article>
    </MotionCard>
  );
}
