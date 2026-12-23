import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { BracketMark } from "@/components/ui/BracketMark";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

/** Shared masthead for every inner page, so page-to-page rhythm stays identical. */
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-white pb-16 pt-[calc(var(--nav-height)+4rem)] md:pb-24 md:pt-[calc(var(--nav-height)+6rem)]">
      <div
        aria-hidden
        className="grid-lines-light absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <div
        aria-hidden
        className="absolute -left-32 -top-32 h-[26rem] w-[26rem] rounded-full bg-brand-500/10 blur-[120px]"
      />

      <div className="absolute right-[max(2rem,calc(50%-38rem))] top-[calc(var(--nav-height)+5rem)] hidden xl:block">
        <BracketMark />
      </div>

      <Container className="relative">
        <Reveal y={12}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>

        <TextReveal
          as="h1"
          immediate
          text={title}
          className="mt-6 max-w-3xl text-[clamp(2.5rem,7vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink"
        />

        <Reveal delay={0.25}>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-slate-600">
            {description}
          </p>
        </Reveal>

        {children ? <div className="mt-10">{children}</div> : null}
      </Container>
    </section>
  );
}
