import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  /** Key words of the title to set in gold. */
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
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
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
      ) : null}

      <TextReveal
        as={as}
        text={title}
        highlight={highlight}
        className={cn(
          "max-w-3xl text-4xl font-extrabold leading-[1.06] tracking-[-0.018em] md:text-5xl lg:text-[3.6rem]",
          "text-fg",
        )}
      />

      {description ? (
        <Reveal delay={0.1}>
          <p
            className={cn(
              "max-w-2xl text-base leading-relaxed md:text-lg",
              "text-mist",
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
