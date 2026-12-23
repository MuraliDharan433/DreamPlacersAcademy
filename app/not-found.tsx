import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70svh] items-center on-dark brand-glow overflow-hidden bg-midnight pt-[var(--nav-height)]">
      <div
        aria-hidden
        className="grid-lines absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />

      <Container className="relative py-24">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
          404
        </p>
        <h1 className="mt-6 max-w-2xl text-[clamp(2.5rem,7vw,4.5rem)] font-black leading-[1] tracking-[-0.022em] text-fg">
          This page could not be found
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-mist">
          The link may be outdated, or the page may have moved. The courses page is usually what people are looking for.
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
