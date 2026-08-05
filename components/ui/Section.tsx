import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "light" | "muted" | "dark";
  size?: "default" | "compact" | "spacious";
}

const tones: Record<NonNullable<SectionProps["tone"]>, string> = {
  light: "bg-white text-ink",
  muted: "bg-slate-50 text-ink",
  dark: "bg-navy text-white",
};

const sizes: Record<NonNullable<SectionProps["size"]>, string> = {
  compact: "py-16 md:py-20",
  default: "py-20 md:py-28 lg:py-32",
  spacious: "py-24 md:py-36 lg:py-44",
};

export function Section({
  children,
  className,
  id,
  tone = "light",
  size = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative overflow-hidden", tones[tone], sizes[size], className)}
    >
      {children}
    </section>
  );
}
