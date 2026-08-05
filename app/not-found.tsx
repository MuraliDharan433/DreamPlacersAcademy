import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70svh] items-center overflow-hidden bg-white pt-[var(--nav-height)]">
      <div
        aria-hidden
        className="grid-lines-light absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />

      <Container className="relative py-24">
        <p className="font-display text-sm font-medium uppercase tracking-[0.2em] text-brand-600">
          404
        </p>
        <h1 className="mt-6 max-w-2xl font-display text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
          This page is not part of the syllabus
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-600">
          The link may be outdated, or the page may have moved. The courses page
          is usually what people are looking for.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="/" size="lg">
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to home
          </Button>
          <Button href="/courses" variant="secondary" size="lg">
            Browse courses
          </Button>
        </div>
      </Container>
    </section>
  );
}
