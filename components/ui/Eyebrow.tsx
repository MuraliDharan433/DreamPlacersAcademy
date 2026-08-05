import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: string;
  tone?: "light" | "dark";
  className?: string;
}

/** Small label above a section heading, with a leading accent rule. */
export function Eyebrow({ children, tone = "light", className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em]",
        tone === "dark" ? "text-brand-300" : "text-brand-600",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "h-px w-8",
          tone === "dark" ? "bg-brand-400/60" : "bg-brand-500/50",
        )}
      />
      {children}
    </p>
  );
}
