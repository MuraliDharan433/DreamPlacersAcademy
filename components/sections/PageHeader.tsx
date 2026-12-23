import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LogoMark } from "@/components/ui/LogoMark";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  /** Key words of the title to set in gold. */
  highlight?: string;
  description: string;
  children?: ReactNode;
}

/** Shared masthead for every inner page, so page-to-page rhythm stays identical. */
export function PageHeader({
  eyebrow,
  title,
  highlight,
  description,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative on-dark brand-glow overflow-hidden bg-midnight pb-16 pt-[calc(var(--nav-height)+4rem)] md:pb-24 md:pt-[calc(var(--nav-height)+6rem)]">
      <div
        aria-hidden
        className="grid-lines absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />

      <div className="absolute right-[max(2rem,calc(50%-38rem))] top-[calc(var(--nav-height)+4rem)] hidden xl:block">
        <LogoMark />
      </div>

      <Container className="relative">
        <Reveal y={12}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>

        <TextReveal
          as="h1"
          immediate
          text={title}
          highlight={highlight}
          className="mt-6 max-w-3xl text-[clamp(2.5rem,7vw,4.75rem)] font-black leading-[1] tracking-[-0.022em] text-fg"
        />

        <Reveal delay={0.25}>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-mist">
            {description}
          </p>
        </Reveal>

        {children ? <div className="mt-10">{children}</div> : null}
      </Container>
    </section>
  );
}
