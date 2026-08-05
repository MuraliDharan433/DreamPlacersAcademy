import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className,
  as = "h2",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        centered && "items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <Reveal y={12}>
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </Reveal>
      ) : null}

      <TextReveal
        as={as}
        text={title}
        className={cn(
          "max-w-3xl text-4xl font-semibold leading-[1.08] md:text-5xl lg:text-[3.4rem]",
          tone === "dark" ? "text-white" : "text-ink",
        )}
      />

      {description ? (
        <Reveal delay={0.1}>
          <p
            className={cn(
              "max-w-2xl text-base leading-relaxed md:text-lg",
              tone === "dark" ? "text-slate-300" : "text-slate-600",
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
