import { MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { siteConfig } from "@/data/site";
import { telHref, whatsappEnquiryHref } from "@/lib/utils";

interface CallToActionProps {
  title?: string;
  description?: string;
}

export function CallToAction({
  title = "Ready to start your IT career?",
  description = "Message us on WhatsApp and our team will walk you through the syllabus, batch timings and fees — and tell you honestly which course fits where you are starting from.",
}: CallToActionProps) {
  return (
    <Section tone="muted" size="compact">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-navy px-8 py-16 md:px-16 md:py-24">
          <div aria-hidden className="grid-lines absolute inset-0 opacity-30" />
          <div
            aria-hidden
            className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-brand-600/25 blur-[120px]"
          />

          <div className="relative max-w-2xl">
            <TextReveal
              text={title}
              className="font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.05] text-white"
            />
            <Reveal delay={0.1}>
              <p className="mt-6 text-base leading-relaxed text-slate-300 md:text-lg">
                {description}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button href={whatsappEnquiryHref} size="lg">
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Start Your Journey
                </Button>
                <Button
                  href={telHref(siteConfig.phone)}
                  variant="inverse"
                  size="lg"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  {siteConfig.phoneDisplay}
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
