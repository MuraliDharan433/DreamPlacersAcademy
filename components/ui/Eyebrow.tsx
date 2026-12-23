import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: string;
  className?: string;
}

/** Small gold label above a section heading, with a leading accent rule. */
export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[0.8rem] font-bold uppercase tracking-[0.18em] text-accent",
        className,
      )}
    >
      <span aria-hidden className="h-px w-8 bg-gold-500/60" />
      {children}
    </p>
  );
}
